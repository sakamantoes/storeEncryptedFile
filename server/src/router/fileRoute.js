// import express from "express";
// import multer from "multer";
// import { requireAuth } from "../middlewares/authmiddleware.js";
// import {
//   uploadFile,
//   downloadMetadata,
//   downloadFileBlod,
// } from "../controller/fileController.js";

// const router = express.Router();
// const upload = multer({
//   storage: multer.memoryStorage(),
//   limits: { fileSize: 50 * 1024 * 1024 },
// });

// router.post("/upload", requireAuth, upload, single("file"), uploadFile);
// router.get("/meta/:id", requireAuth, downloadMetadata);
// router.get("/download/:id", requireAuth, downloadFileBlod);

// export default router;
