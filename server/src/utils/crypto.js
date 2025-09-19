import crypto from "crypto";

/**
 * Encrypt buffer using password-derived key (PBKDF2 + AES-256-GCM).
 */
export const wrapWithPassword = (plainBuffer, password) => {
  const salt = crypto.randomBytes(16); // unique salt per encryption
  const key = crypto.pbkdf2Sync(password, salt, 200000, 32, "sha256"); // 32 bytes
  const iv = crypto.randomBytes(12); // AES-GCM IV size = 12 bytes
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainBuffer), cipher.final()]);
  const tag = cipher.getAuthTag();

  return {
    encryptedBase64: encrypted.toString("base64"),
    ivHex: iv.toString("hex"),
    saltHex: salt.toString("hex"),
    tagHex: tag.toString("hex"),
  };
};

/**
 * Encrypt buffer with fixed admin key (AES-256-GCM).
 */
export const wrapWithAdminKey = (plainBuffer, adminHexKey) => {
  const key = Buffer.from(adminHexKey, "hex");

  if (key.length !== 32) {
    throw new Error(
      "Invalid admin key length: must be 32 bytes (64 hex chars)"
    );
  }

  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainBuffer), cipher.final()]);
  const tag = cipher.getAuthTag();

  return {
    encryptedBase64: encrypted.toString("base64"),
    ivHex: iv.toString("hex"),
    tagHex: tag.toString("hex"),
  };
};

/**
 * Decrypt buffer with fixed admin key (AES-256-GCM).
 */
export const unwrapWithAdminKey = (
  encryptedBase64,
  ivHex,
  tagHex,
  adminHexKey
) => {
  const key = Buffer.from(adminHexKey, "hex");

  if (key.length !== 32) {
    throw new Error(
      "Invalid admin key length: must be 32 bytes (64 hex chars)"
    );
  }

  const iv = Buffer.from(ivHex, "hex");
  const encrypted = Buffer.from(encryptedBase64, "base64");
  const tag = Buffer.from(tagHex, "hex");

  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  const out = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return out;
};

/**
 * Generate a secure admin key (run once and store in .env).
 */
export const generateAdminKey = () => {
  return crypto.randomBytes(32).toString("hex"); // 64 hex chars
};
