using System.Security.Cryptography;

public class Pitfalls {
    public CipherMode BadEcb() {
        // ruleid: wise-cybersecurity.aes-ecb-mode-cs
        return CipherMode.ECB;
    }

    public AesGcm OkGcm(byte[] key32) {
        // ok: wise-cybersecurity.aes-ecb-mode-cs
        return new AesGcm(key32, 16);
    }

    public byte[] BadHash(byte[] pw) {
        // ruleid: wise-cybersecurity.weak-password-hash-cs
        return MD5.HashData(pw);
    }

    public byte[] OkHash(byte[] data) {
        // ok: wise-cybersecurity.weak-password-hash-cs
        return SHA256.HashData(data);
    }
}
