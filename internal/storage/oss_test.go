package storage

import (
	"strings"
	"testing"
)

func TestDetectContentTypeAndSanitizeFilename(t *testing.T) {
	if got := detectContentType("chart.svg", strings.NewReader("<svg></svg>")); got != "image/svg+xml" {
		t.Fatalf("SVG 应识别为 image/svg+xml，实际 %q", got)
	}
	if got := sanitizeFilename("../../my chart (1).svg"); got != "my_chart__1_.svg" {
		t.Fatalf("文件名清理不符: %q", got)
	}
	if got := sanitizeFilename("   "); got != "file" {
		t.Fatalf("空文件名应回退 file，实际 %q", got)
	}
}
