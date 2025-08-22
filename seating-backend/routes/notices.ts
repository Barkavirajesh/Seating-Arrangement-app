import express from "express";

// Make sure the file exists at the specified path, or update the path if necessary
import * as noticeController from "../src/controllers/services/noticeController"
const router = express.Router();

router.post("/", noticeController.NoticeController.createNotice);
router.get("/", noticeController.NoticeController.getAllNotices);
router.put("/:id", noticeController.NoticeController.updateNotice);
router.delete("/:id", noticeController.NoticeController.deleteNotice);

export default router;
