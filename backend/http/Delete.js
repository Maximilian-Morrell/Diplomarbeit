import express from "express";
import { AuthMiddleware } from '../middleware/authMiddleware.js';
import { DeleteCity, DeleteCountry, DeleteInterest, DeleteRegion, DeleteTrip, DeleteTripRequest, DeleteType, hasCityImage } from "../db/dbServer.js";
import fs from "fs/promises";
import path from "path";

const router = express.Router();

router.delete("/country", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeleteCountry(id);
        res.status(200).json({ result: result })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete country' });
    }
})

router.delete("/city", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const oldImageURL = await hasCityImage(id)

        try {
            if (oldImageURL.picture_url != null) {
                await fs.rm(path.join(process.cwd(), oldImageURL.picture_url))
            }
        }
        catch (err) {
            console.error("Picture File not Found")
        }

        const result = await DeleteCity(id);
        res.status(200).json({ result: result })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete country' });
    }
})

router.delete("/region", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeleteRegion(id);
        res.status(200).json({ result: result })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete region' });
    }
})

router.delete("/type", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeleteType(id);
        res.status(200).json({ result: result })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete type' });
    }
})

router.delete("/interest", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeleteInterest(id);
        res.status(200).json({ result: result })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete interest' });
    }
})

router.delete("/place", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeletePlace(id);
        res.status(200).json({ result: result })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete place' });
    }
})

router.delete("/tripRequest", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeleteTripRequest(id)
        res.status(200).json({ message: "Success", result: result })
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete tripRequest' });
    }
})

router.delete("/Trip", AuthMiddleware, async (req, res) => {
    try {
        const { id } = req.body;

        const result = await DeleteTrip(id)
        res.status(200).json({ message: "success" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete tripRequest' });
    }
})

export default router;