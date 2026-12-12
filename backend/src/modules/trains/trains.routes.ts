
import { Router } from "express";

import trainsController from "./trains.controller.js";

const router = Router();

// Get all trains
router.get("/", trainsController.getAllTrains);

export default router;