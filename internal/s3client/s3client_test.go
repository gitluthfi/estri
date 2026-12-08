package s3client

import (
	"context"
	"sync"
	"testing"

	"estri/internal/crypto"
	"estri/internal/models"

	"github.com/google/uuid"
)

// Run with -race: Factory is shared by all HTTP handlers.
func TestFactoryConcurrentUse(t *testing.T) {
	enc, _ := crypto.New("k")
	f := NewFactory(enc)
	ak, _ := enc.Encrypt("AKIA")
	sk, _ := enc.Encrypt("secret")
	creds := make([]*models.AWSCredential, 4)
	for i := range creds {
		creds[i] = &models.AWSCredential{ID: uuid.New(), AuthMethod: models.AuthMethodStaticKeys, Region: "us-east-1", AccessKeyEnc: ak, SecretKeyEnc: sk}
	}
	var wg sync.WaitGroup
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			c := creds[i%len(creds)]
			_, _ = f.ClientFor(context.Background(), c)
			if i%10 == 0 {
				f.Invalidate(c.ID.String())
			}
		}(i)
	}
	wg.Wait()
}
