import { File } from "../model/fileModel.js";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";

dotenv.config();

export async function uploadFile(req, res) {
  const userId = req.userId;
  const { origName, mime, encryptedFileKey, fileKeyIv } = req.body;
  const file = req.file;
  if (!file) return res.status(400).json({ error: "no file" });

  const id = uuidv4();
  const dir = path.join(
    process.cwd(),
    process.env.DATA_DIR || "upload",
    userId
  );
  fs.mkdirSync(dir, { recursive: true });

  const storedName = `${id}.enc`;
  const storePath = path.join(dir, storedName);
  fs.writeFileSync(storePath, file.buffer);

  await File.create({
    id,
    userId,
    origName,
    size: file.size,
    storePath,
    encryptedFileKey,
    fileKeyIv,
  });

  res.json({
    ok: true,
    id,
  });
}

import { createReadStream } from "fs";
export async function downloadMetadata(req, res) {
  const { id } = req.params;
  const file = await File.findByPk(id);
  if (!file) return res.status(404).end();
  if (file.userId !== req.userId) return res.status(403).end();

  res.json({
    id: file.id,
    origName: file.origName,
    mime: file.mime,
    size: file.size,
    encryptedFileKey: file.encryptedFileKey,
    fileKeyIv: file.fileKeyIv,
  });
}

export async function downloadFileBlod(req, res) {
  const { id } = req.params;
  const file = await file.findByPk(id);
  if (!file) return res.status(404).end();
  if (file.userId !== req.userId) return res.status(403).end();

  res.setHeader("Content-Type", file.mime);
  res.setHeader(
    "Content-Disposition",
    `attachment; filename ="${file.origName}"`
  );
  const stream = createReadStream(file.storePath);
  stream.pipe(res);
}
