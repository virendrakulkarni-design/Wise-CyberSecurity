import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;

public class Pitfalls {
    void badEcb() throws Exception {
        // ruleid: wise-cybersecurity.aes-ecb-mode-java
        Cipher.getInstance("AES/ECB/PKCS5Padding");
    }

    void okGcm() throws Exception {
        // ok: wise-cybersecurity.aes-ecb-mode-java
        Cipher.getInstance("AES/GCM/NoPadding");
    }

    void badStaticIv() {
        // ruleid: wise-cybersecurity.static-iv-nonce-java
        byte[] iv = new byte[12];
        new GCMParameterSpec(128, iv);
    }

    void badStringIv() {
        // ruleid: wise-cybersecurity.static-iv-nonce-java
        new GCMParameterSpec(128, "static123456".getBytes(StandardCharsets.UTF_8));
    }

    void okRandomIv() {
        // ok: wise-cybersecurity.static-iv-nonce-java
        byte[] iv = new byte[12];
        new SecureRandom().nextBytes(iv);
        new GCMParameterSpec(128, iv);
    }

    void badHash() throws Exception {
        // ruleid: wise-cybersecurity.weak-password-hash-java
        MessageDigest.getInstance("MD5");
    }

    void okHash() throws Exception {
        // ok: wise-cybersecurity.weak-password-hash-java
        MessageDigest.getInstance("SHA-256");
    }
}
