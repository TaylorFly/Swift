package tools

import (
	"context"
	"errors"
	"fmt"
	"path/filepath"
	"strings"

	"swift/internal/agent/sandbox"
)

// FilePublisher 把宿主机本地文件上传到对象存储，返回前端可访问的路径（如 /files/<key>）。
type FilePublisher interface {
	UploadPublicFile(ctx context.Context, localPath, filename string) (string, error)
}

type publishFileArgs struct {
	Path string `json:"path" jsonschema:"required" jsonschema_description:"沙箱 /workspace 内的文件路径，例如 chart.svg 或 output/report.zip"`
}

// RegisterPublishFile 注册宿主侧文件发布工具：从沙箱工作区读出文件并上传到 OSS，
// 返回可直接嵌入最终回复的 Markdown 图片或下载链接。沙箱本身不接触任何 OSS 凭证。
func RegisterPublishFile(reg *Registry, workspace func(context.Context) (string, error), pub FilePublisher) {
	if pub == nil {
		return
	}
	const desc = "把沙箱 /workspace 中生成的文件（如 SVG/PNG/JPG 图片或 zip 压缩包等）发布到对象存储，返回可直接嵌入回复的 Markdown 图片或下载链接。"
	reg.Add("publish_file", desc, func(ctx context.Context, in publishFileArgs) (string, error) {
		ws, err := workspace(ctx)
		if err != nil {
			return "", err
		}
		realPath, err := resolveWorkspaceFile(ws, in.Path)
		if err != nil {
			return "", err
		}
		name := filepath.Base(realPath)
		url, err := pub.UploadPublicFile(ctx, realPath, name)
		if err != nil {
			return "", err
		}
		if isImageFile(name) {
			return fmt.Sprintf("已发布图片，请在回复中直接嵌入以下 Markdown：\n![%s](%s)", name, url), nil
		}
		return fmt.Sprintf("已发布文件，请在回复中直接提供以下 Markdown 下载链接：\n[%s](%s)", name, url), nil
	})
}

// resolveWorkspaceFile 把模型传入的沙箱路径映射到宿主机文件，并阻断 ../ 与符号链接逃逸。
func resolveWorkspaceFile(ws, rawPath string) (string, error) {
	p := strings.TrimSpace(rawPath)
	if p == "" {
		return "", errors.New("path 不能为空")
	}
	p = strings.TrimPrefix(p, sandbox.Workspace+"/")
	p = strings.TrimPrefix(p, "/")

	realWS, err := filepath.EvalSymlinks(ws)
	if err != nil {
		return "", fmt.Errorf("读取工作区失败: %w", err)
	}
	realTarget, err := filepath.EvalSymlinks(filepath.Join(realWS, filepath.Clean(p)))
	if err != nil {
		return "", fmt.Errorf("文件不存在: %s", rawPath)
	}
	rel, err := filepath.Rel(realWS, realTarget)
	if err != nil || rel == "." || rel == ".." || strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
		return "", errors.New("只能发布 /workspace 内的文件")
	}
	return realTarget, nil
}

func isImageFile(name string) bool {
	switch strings.ToLower(filepath.Ext(name)) {
	case ".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif":
		return true
	default:
		return false
	}
}
