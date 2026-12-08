package middleware

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"estri/internal/auth"
	"estri/internal/models"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

func setup(t *testing.T, role models.Role) (*gin.Engine, string) {
	gin.SetMode(gin.TestMode)
	m := auth.NewJWTManager("s", 5)
	tok, _, _ := m.Generate(&models.User{ID: uuid.New(), Username: "u", Role: role})
	r := gin.New()
	g := r.Group("/", RequireAuth(m))
	g.GET("/any", func(c *gin.Context) { c.Status(200) })
	g.GET("/admin", RequireRole(models.RoleAdmin), func(c *gin.Context) { c.Status(200) })
	return r, tok
}

func do(r *gin.Engine, path string, mut func(*http.Request)) int {
	req := httptest.NewRequest("GET", path, nil)
	if mut != nil {
		mut(req)
	}
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)
	return w.Code
}

func TestAuthAndRBAC(t *testing.T) {
	r, devTok := setup(t, models.RoleDev)
	if c := do(r, "/any", nil); c != 401 {
		t.Errorf("no token: %d", c)
	}
	if c := do(r, "/any", func(q *http.Request) { q.AddCookie(&http.Cookie{Name: CookieName, Value: "junk"}) }); c != 401 {
		t.Errorf("junk token: %d", c)
	}
	if c := do(r, "/any", func(q *http.Request) { q.AddCookie(&http.Cookie{Name: CookieName, Value: devTok}) }); c != 200 {
		t.Errorf("dev any: %d", c)
	}
	if c := do(r, "/admin", func(q *http.Request) { q.Header.Set("Authorization", "Bearer "+devTok) }); c != 403 {
		t.Errorf("dev on admin route: %d", c)
	}
	r2, adminTok := setup(t, models.RoleAdmin)
	if c := do(r2, "/admin", func(q *http.Request) { q.Header.Set("Authorization", "Bearer "+adminTok) }); c != 200 {
		t.Errorf("admin on admin route: %d", c)
	}
}
