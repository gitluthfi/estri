package handlers

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestSPATraversalAndFallback(t *testing.T) {
	gin.SetMode(gin.TestMode)
	root := t.TempDir()
	static := filepath.Join(root, "dist")
	_ = os.MkdirAll(static, 0o755)
	_ = os.WriteFile(filepath.Join(static, "index.html"), []byte("INDEX"), 0o644)
	_ = os.WriteFile(filepath.Join(root, "secret.txt"), []byte("TOPSECRET"), 0o644)

	r := gin.New()
	r.NoRoute(ServeSPA(static))

	for _, p := range []string{"/../secret.txt", "/..%2fsecret.txt", "/%2e%2e/secret.txt", "/a/../../secret.txt"} {
		w := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.URL.Path = strings.ReplaceAll(p, "%2f", "/")
		r.ServeHTTP(w, req)
		if strings.Contains(w.Body.String(), "TOPSECRET") {
			t.Errorf("traversal leaked file via %q", p)
		}
	}

	w := httptest.NewRecorder()
	r.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/some/route", nil))
	if !strings.Contains(w.Body.String(), "INDEX") {
		t.Error("SPA fallback did not serve index.html")
	}
}
