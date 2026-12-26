import express from "express";
import { AuthMiddleware } from '../middleware/authMiddleware.js';
import { GenerateTrip } from "../AI/aiServer.js";


const router = express.Router();


router.post("/generate-trip", async (req, res) => {

    const result = await GenerateTrip(req.body);
    res.json(result);
});



export default router;