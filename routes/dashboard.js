/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Analytics APIs
 */

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get dashboard summary
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Summary data }
 */

import express from "express";
import Record from "../models/Record.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.get("/summary", authenticate, async (req, res) => {
  const summary = await Record.aggregate([
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
      },
    },
  ]);

  const categoryWise = await Record.aggregate([
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" },
      },
    },
  ]);

  res.json({ summary, categoryWise });
});

export default router;
