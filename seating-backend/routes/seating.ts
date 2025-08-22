import express from "express";


import * as SeatingController from "../src/controllers/SeatingController";

const router = express.Router();

router.post('/generate', SeatingController.generateSeating);
router.get('/', SeatingController.getSeatingArrangement);
router.delete('/', SeatingController.getSeatingArrangement);

export default router;
