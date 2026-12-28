package main

import (
	"crypto/md5"
	"crypto/tls"
)

func badHash(pw []byte) [16]byte {
	// ruleid: wise-cybersecurity.weak-password-hash-go
	return md5.Sum(pw)
}

func badTls() *tls.Config {
	// ruleid: wise-cybersecurity.tls-verify-disabled-go
	return &tls.Config{InsecureSkipVerify: true}
}

func okTls() *tls.Config {
	// ok: wise-cybersecurity.tls-verify-disabled-go
	return &tls.Config{MinVersion: tls.VersionTLS13}
}
