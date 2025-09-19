import { User } from "../model/userModel.js";
import bcrypt from "bcrypt";
import { wrapWithPassword, wrapWithAdminKey } from "../utils/crypto.js";
import { sendCredentails } from "../utils/email.js";
import crypto from "crypto";
import bip39 from "bip39";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export async function register(req, res) {
  const { email } = req.body;
  try {
    if (!email) return res.status(400).json({ error: "email required" });

    const umk = crypto.randomBytes(32);

    const accessPass = crypto.randomBytes(10).toString("hex");
    const deletePass = crypto.randomBytes(10).toString("hex");
    const mnemonic = bip39.generateMnemonic();

    const wrappedAccess = wrapWithPassword(umk, accessPass);
    const wrappedDelete = wrapWithPassword(umk, accessPass);
    const wrappedMnemonic = wrapWithPassword(umk, accessPass);
    const wrappedAdmin = wrapWithAdminKey(umk, process.env.ADMIN_RECOVERY_KEY);

    const hashedAccess = await bcrypt.hash(accessPass, 10);
    const hashDelete = await bcrypt.hash(deletePass, 10);

    await User.create({
      email,
      hashedAccessPassword: hashedAccess,
      hashedDeletePassword: hashDelete,
      wrappedUmkAccess: wrappedAccess.encryptedBase64,
      accessSalt: wrappedAccess.saltHex,
      accessIv: wrappedAccess.ivHex,
      accessTag: wrappedAccess.tagHex,
      wrappedUmkDelete: wrappedDelete.encryptedBase64,
      deleteSalt: wrappedDelete.saltHex,
      deleteIv: wrappedDelete.ivHex,
      deleteTag: wrappedDelete.tagHex,
      wrappedUmkMnemonic: wrappedMnemonic.encryptedBase64,
      mnemonicSalt: wrappedMnemonic.saltHex,
      mnemonicIv: wrappedMnemonic.ivHex,
      mnemonicTag: wrappedMnemonic.tagHex,
      wrappedUmkAdmin: wrappedAccess.encryptedBase64,
      adminIv: wrappedAdmin.ivHex,
      adminTag: wrappedAdmin.tagHex,
    });

    await sendCredentails(email, accessPass, deletePass, mnemonic);

    res.json({
      ok: true,
      message: "Account created - credentails sent by email",
    });
  } catch (error) {
    res.status(401).json({ message: "error", error });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email + password required" });

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(400).json({ error: "user not found" });

  const ok = await bcrypt.compare(password, user.hashedAccessPassword);
  if (!ok) return res.status(400).json({ message: `incorrect credencails` });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });

  res.json({
    token,
    user: { id: user.id, email: user.email },
    wrappedUmk: {
      encryptedBase64: user.wrappedUmkDelete,
      saltHex: user.accessSalt,
      ivHex: user.accessIv,
      tagHex: user.accessTag,
    },
  });
}
