package auth

import (
	"testing"
	"time"

	"estri/internal/models"

	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
)

func TestJWTRoundTrip(t *testing.T) {
	m := NewJWTManager("secret", 5)
	u := &models.User{ID: uuid.New(), Username: "a", Role: models.RoleDev}
	tok, _, err := m.Generate(u)
	if err != nil {
		t.Fatal(err)
	}
	c, err := m.Verify(tok)
	if err != nil || c.UserID != u.ID || c.Role != models.RoleDev {
		t.Fatalf("bad claims %+v err %v", c, err)
	}
}

func TestJWTRejects(t *testing.T) {
	m := NewJWTManager("secret", 5)
	claims := Claims{Role: models.RoleAdmin, RegisteredClaims: jwt.RegisteredClaims{
		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Hour)),
	}}

	none, _ := jwt.NewWithClaims(jwt.SigningMethodNone, claims).SignedString(jwt.UnsafeAllowNoneSignatureType)
	if _, err := m.Verify(none); err == nil {
		t.Error("alg=none accepted")
	}

	wrong, _ := jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte("other"))
	if _, err := m.Verify(wrong); err == nil {
		t.Error("wrong secret accepted")
	}

	claims.ExpiresAt = jwt.NewNumericDate(time.Now().Add(-time.Minute))
	expired, _ := jwt.NewWithClaims(jwt.SigningMethodHS256, claims).SignedString([]byte("secret"))
	if _, err := m.Verify(expired); err == nil {
		t.Error("expired token accepted")
	}
}
