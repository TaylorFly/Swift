package storage

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/minio/minio-go/v7"
	"github.com/minio/minio-go/v7/pkg/credentials"
)

const (
	PublicBucket       = "swift-files"
	maxPublicFileBytes = 50 << 20 // 50 MiB
)

// OSSConfig 描述 S3/MinIO 对象存储连接配置。
type OSSConfig struct {
	Endpoint  string
	AccessKey string
	SecretKey string
	Bucket    string
	UseSSL    bool
}

// OSSStore 负责沙箱 workspace 归档读写，以及 Agent 产出的公开文件上传。
type OSSStore struct {
	client       *minio.Client
	bucket       string
	publicBucket string
}

// NewOSSStore 初始化 MinIO/S3 客户端，确保私有工作区桶与只读公开文件桶就绪。
func NewOSSStore(ctx context.Context, cfg OSSConfig) (*OSSStore, error) {
	client, err := minio.New(cfg.Endpoint, &minio.Options{
		Creds:  credentials.NewStaticV4(cfg.AccessKey, cfg.SecretKey, ""),
		Secure: cfg.UseSSL,
	})
	if err != nil {
		return nil, fmt.Errorf("初始化 OSS 客户端失败: %w", err)
	}

	if err := ensureBucket(ctx, client, cfg.Bucket); err != nil {
		return nil, err
	}
	if err := ensureBucket(ctx, client, PublicBucket); err != nil {
		return nil, err
	}
	// 公开桶仅放开单对象读取（禁止 ListBucket），供 Nginx /files/ 反代直出。
	policy := fmt.Sprintf(`{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"AWS":["*"]},"Action":["s3:GetObject"],"Resource":["arn:aws:s3:::%s/*"]}]}`, PublicBucket)
	if err := client.SetBucketPolicy(ctx, PublicBucket, policy); err != nil {
		return nil, fmt.Errorf("设置公开桶 %q 只读策略失败: %w", PublicBucket, err)
	}

	return &OSSStore{client: client, bucket: cfg.Bucket, publicBucket: PublicBucket}, nil
}

func ensureBucket(ctx context.Context, client *minio.Client, name string) error {
	exists, err := client.BucketExists(ctx, name)
	if err != nil {
		return fmt.Errorf("检查 OSS Bucket %q 失败: %w", name, err)
	}
	if !exists {
		if err := client.MakeBucket(ctx, name, minio.MakeBucketOptions{}); err != nil {
			return fmt.Errorf("创建 OSS Bucket %q 失败: %w", name, err)
		}
		slog.Info("已创建 OSS Bucket", "bucket", name)
	}
	return nil
}

func objectKey(sessionID string) string {
	return fmt.Sprintf("workspaces/%s.tar.gz", sessionID)
}

// UploadDir 将 srcDir 打包为 tar.gz 后上传到 OSS。
// 先写入本地临时文件以获取准确的字节长度，避免未知长度流式上传导致服务端分片开销。
func (s *OSSStore) UploadDir(ctx context.Context, sessionID, srcDir string) error {
	tmp, err := os.CreateTemp("", "ws-archive-*.tar.gz")
	if err != nil {
		return fmt.Errorf("创建临时归档文件失败: %w", err)
	}
	tmpPath := tmp.Name()
	defer func() {
		_ = tmp.Close()
		_ = os.Remove(tmpPath)
	}()

	if err := TarDir(srcDir, tmp); err != nil {
		return fmt.Errorf("打包目录 %q 失败: %w", srcDir, err)
	}
	info, err := tmp.Stat()
	if err != nil {
		return fmt.Errorf("读取临时归档状态失败: %w", err)
	}
	if _, err := tmp.Seek(0, 0); err != nil {
		return fmt.Errorf("重置临时归档游标失败: %w", err)
	}

	key := objectKey(sessionID)
	_, err = s.client.PutObject(ctx, s.bucket, key, tmp, info.Size(), minio.PutObjectOptions{
		ContentType: "application/gzip",
	})
	if err != nil {
		return fmt.Errorf("上传归档 %q 到 OSS 失败: %w", key, err)
	}
	slog.Info("workspace 已上传至 OSS", "sessionID", sessionID, "key", key, "bytes", info.Size())
	return nil
}

// DownloadDir 从 OSS 下载并解压 sessionID 对应的工作区。
// 若对象不存在（新会话首次启动），返回 (false, nil)。
func (s *OSSStore) DownloadDir(ctx context.Context, sessionID, dstDir string) (bool, error) {
	key := objectKey(sessionID)
	obj, err := s.client.GetObject(ctx, s.bucket, key, minio.GetObjectOptions{})
	if err != nil {
		return false, fmt.Errorf("获取 OSS 对象 %q 失败: %w", key, err)
	}
	defer obj.Close()

	// GetObject 是惰性请求，必须 Stat 才会触发远端校验并返回 NoSuchKey
	if _, err := obj.Stat(); err != nil {
		if minio.ToErrorResponse(err).Code == "NoSuchKey" {
			return false, nil
		}
		return false, fmt.Errorf("读取 OSS 对象 %q 元信息失败: %w", key, err)
	}

	if err := UntarDir(obj, dstDir); err != nil {
		return false, fmt.Errorf("解压 OSS 归档 %q 到 %q 失败: %w", key, dstDir, err)
	}
	slog.Info("已从 OSS 恢复 workspace", "sessionID", sessionID, "key", key, "dstDir", dstDir)
	return true, nil
}

// UploadPublicFile 上传本地文件到公开桶，返回前端可直接嵌入 Markdown 的 /files/<key> 路径。
func (s *OSSStore) UploadPublicFile(ctx context.Context, localPath, filename string) (string, error) {
	f, err := os.Open(localPath)
	if err != nil {
		return "", fmt.Errorf("打开文件失败: %w", err)
	}
	defer f.Close()

	info, err := f.Stat()
	if err != nil {
		return "", fmt.Errorf("读取文件信息失败: %w", err)
	}
	if info.IsDir() {
		return "", errors.New("不能直接发布目录，请先打包成压缩包")
	}
	if info.Size() == 0 {
		return "", errors.New("文件内容为空")
	}
	if info.Size() > maxPublicFileBytes {
		return "", fmt.Errorf("文件超过 %d MiB 上限", maxPublicFileBytes>>20)
	}

	name := sanitizeFilename(filename)
	contentType := detectContentType(name, f)
	if _, err := f.Seek(0, io.SeekStart); err != nil {
		return "", err
	}

	var rnd [16]byte
	if _, err := rand.Read(rnd[:]); err != nil {
		return "", err
	}
	key := hex.EncodeToString(rnd[:]) + "/" + name
	if _, err := s.client.PutObject(ctx, s.publicBucket, key, f, info.Size(), minio.PutObjectOptions{
		ContentType: contentType,
	}); err != nil {
		return "", fmt.Errorf("上传文件到 OSS 失败: %w", err)
	}
	slog.Info("公开文件已上传", "key", key, "contentType", contentType, "bytes", info.Size())
	return "/files/" + key, nil
}

func detectContentType(filename string, r io.Reader) string {
	ext := strings.ToLower(filepath.Ext(filename))
	if ext == ".svg" {
		return "image/svg+xml"
	}
	if ct := mime.TypeByExtension(ext); ct != "" {
		return ct
	}
	var buf [512]byte
	n, _ := r.Read(buf[:])
	return http.DetectContentType(buf[:n])
}

// sanitizeFilename 只保留 URL 与 Markdown 安全的 ASCII 字符，避免空格或括号破坏链接语法。
func sanitizeFilename(raw string) string {
	base := filepath.Base(strings.TrimSpace(raw))
	cleaned := strings.Map(func(r rune) rune {
		if (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') || r == '.' || r == '-' || r == '_' {
			return r
		}
		return '_'
	}, base)
	cleaned = strings.Trim(cleaned, "._")
	if cleaned == "" {
		return "file"
	}
	return cleaned
}
