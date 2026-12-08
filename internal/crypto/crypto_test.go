package crypto

import "testing"

func TestRoundTrip(t *testing.T) {
	e, err := New("passphrase")
	if err != nil {
		t.Fatal(err)
	}
	enc, err := e.Encrypt("AKIAEXAMPLE")
	if err != nil {
		t.Fatal(err)
	}
	if enc == "AKIAEXAMPLE" {
		t.Fatal("ciphertext equals plaintext")
	}
	got, err := e.Decrypt(enc)
	if err != nil || got != "AKIAEXAMPLE" {
		t.Fatalf("got %q err %v", got, err)
	}
}

func TestNonceUniqueAndTamper(t *testing.T) {
	e, _ := New("k")
	a, _ := e.Encrypt("x")
	b, _ := e.Encrypt("x")
	if a == b {
		t.Fatal("nonce reused")
	}
	if _, err := e.Decrypt(a[:len(a)-4] + "AAAA"); err == nil {
		t.Fatal("tampered ciphertext accepted")
	}
	other, _ := New("other")
	if _, err := other.Decrypt(a); err == nil {
		t.Fatal("wrong key accepted")
	}
	if _, err := e.Decrypt("AA=="); err == nil {
		t.Fatal("short ciphertext accepted")
	}
}

func TestEmptyKeyRejected(t *testing.T) {
	if _, err := New(""); err == nil {
		t.Fatal("empty key accepted")
	}
}
