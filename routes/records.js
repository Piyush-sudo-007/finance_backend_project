/**
 * @swagger
 * tags:
 *   name: Records
 *   description: Financial records APIs
 */

/**
 * @swagger
 * /api/records:
 *   post:
 *     summary: Create a financial record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount: { type: number }
 *               type: { type: string }
 *               category: { type: string }
 *               date: { type: string }
 *               description: { type: string }
 *     responses:
 *       200: { description: Record created }
 */

/**
 * @swagger
 * /api/records:
 *   get:
 *     summary: Get records with filters
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: type
 *         schema: { type: string }
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *       - in: query
 *         name: startDate
 *         schema: { type: string }
 *       - in: query
 *         name: endDate
 *         schema: { type: string }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200: { description: Records fetched }
 */

/**
 * @swagger
 * /api/records/{id}:
 *   put:
 *     summary: Update record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Record updated }
 */

/**
 * @swagger
 * /api/records/{id}:
 *   delete:
 *     summary: Delete record
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Record deleted }
 */

import express from "express";
import Record from "../models/Record.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { getRecords } from "../services/recordService.js";
import { recordSchema } from "../validation/recordValidation.js";

const router = express.Router();

router.post("/", authenticate, authorize("Admin"), async (req, res) => {
  const { error } = recordSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const record = await Record.create({ ...req.body, createdBy: req.user.id });
  res.json(record);
});

router.get("/", authenticate, async (req, res) => {
  const records = await getRecords(req.query);
  res.json(records);
});

router.put("/:id", authenticate, authorize("Admin"), async (req, res) => {
  const record = await Record.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(record);
});

router.delete("/:id", authenticate, authorize("Admin"), async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
