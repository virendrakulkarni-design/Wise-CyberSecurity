import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import java.security.MessageDigest;

public class Pitfalls {
    void badEcb() throws Exception {
        // ruleid: wise-cybersecurity.aes-ecb-mode-java
        Cipher.getInstance("AES/ECB/PKCS5Padding");
    }

    void badStaticIv() {
        // ruleid: wise-cybersecurity.static-iv-nonce-java
        byte[] iv = new byte[12];
        new GCMParameterSpec(128, iv);
    }

    void badHash() throws Exception {
        // ruleid: wise-cybersecurity.weak-password-hash-java
        MessageDigest.getInstance("MD5");
    }
}
