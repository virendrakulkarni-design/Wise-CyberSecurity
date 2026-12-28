using System.Security.Cryptography;

public class Pitfalls {
    public CipherMode BadEcb() {
        // ruleid: wise-cybersecurity.aes-ecb-mode-cs
        return CipherMode.ECB;
    }

    public byte[] BadHash(byte[] pw) {
        // ruleid: wise-cybersecurity.weak-password-hash-cs
        return MD5.HashData(pw);
    }
}
