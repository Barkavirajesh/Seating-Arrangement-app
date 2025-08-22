import express from "express";


// ✅ Fix spelling + path
// If you rename the file to "attendanceController.ts" (recommended):
import * as attendenceController from "../src/controllers/services/attendenceController";

// If you keep the old misspelling, then use:
// import attendenceController from "../src/controllers/services/attendenceController";

const router = express.Router();

// Routes using the controller
router.post("/generate-qr", attendenceController.generateQRCodes);
router.post("/mark", attendenceController.markAttendance);
router.get("/", attendenceController.getAttendanceReport);
router.get("/:studentId", attendenceController.getStudentAttendance);

export default router;
