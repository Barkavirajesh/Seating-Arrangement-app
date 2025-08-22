const express = require("express");

import { SeatingController } from "../src/controllers/SeatingController"; // import the class
import { upload } from "../middleware/Upload";

const router = express.Router();

router.post('/upload', upload.single('csvFile'), SeatingController.uploadStudents);
router.get('/', SeatingController.getAllStudents);
router.get('/:id', SeatingController.getStudentById);

export default router;
;