package tools

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

type fakePublisher struct {
	gotPath string
	gotName string
}

func (f *fakePublisher) UploadPublicFile(_ context.Context, localPath, filename string) (string, error) {
	f.gotPath = localPath
	f.gotName = filename
	return "/files/abc/" + filename, nil
}

func TestPublishFileTool(t *testing.T) {
	ws := t.TempDir()
	outside := t.TempDir()
	if err := os.WriteFile(filepath.Join(ws, "chart.svg"), []byte("<svg/>"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(ws, "out.zip"), []byte("zip"), 0o644); err != nil {
		t.Fatal(err)
	}
	secret := filepath.Join(outside, "secret.txt")
	if err := os.WriteFile(secret, []byte("no"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(secret, filepath.Join(ws, "escape.txt")); err != nil {
		t.Fatal(err)
	}

	pub := &fakePublisher{}
	reg := NewRegistry()
	RegisterPublishFile(reg, func(context.Context) (string, error) { return ws, nil }, pub)

	// SVG 返回 Markdown 图片语法（支持 /workspace/ 前缀）
	out, err := reg.Run(context.Background(), "publish_file", json.RawMessage(`{"path":"/workspace/chart.svg"}`))
	if err != nil || !strings.Contains(out.Text, "![chart.svg](/files/abc/chart.svg)") {
		t.Fatalf("SVG 发布结果不符: out=%q err=%v", out.Text, err)
	}

	// 压缩包返回 Markdown 下载链接
	out, err = reg.Run(context.Background(), "publish_file", json.RawMessage(`{"path":"out.zip"}`))
	if err != nil || !strings.Contains(out.Text, "[out.zip](/files/abc/out.zip)") || strings.Contains(out.Text, "![out.zip]") {
		t.Fatalf("压缩包发布结果不符: out=%q err=%v", out.Text, err)
	}

	// 拦截路径穿越和符号链接逃逸
	for _, bad := range []string{`{"path":"../secret.txt"}`, `{"path":"escape.txt"}`} {
		if _, err := reg.Run(context.Background(), "publish_file", json.RawMessage(bad)); err == nil {
			t.Fatalf("越界路径 %s 应被拒绝", bad)
		}
	}
}
