import express from "express";
import Task from "../Model/Task.js";
import { auth, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import Joi from 'joi';

const router = express.Router();

// Joi schemas
/**
 * @swagger
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         title:
 *           type: string
 *           minLength: 3
 *           maxLength: 100
 *         description:
 *           type: string
 *           maxLength: 500
 *         priority:
 *           type: string
 *           enum: [low, medium, high]
 *           default: medium
 *         status:
 *           type: string
 *           enum: [pending, in-progress, completed]
 *           default: pending
 *         dueDate:
 *           type: string
 *           format: date-time
 *     TaskResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         priority:
 *           type: string
 *         status:
 *           type: string
 *         dueDate:
 *           type: string
 *         user:
 *           type: object
 *           properties:
 *             name:
 *               type: string
 *             email:
 *               type: string
 */
const taskSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500),
  priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
  status: Joi.string().valid('pending', 'in-progress', 'completed').default('pending'),
  dueDate: Joi.date().min('now')
});

const updateSchema = Joi.object({
  title: Joi.string().min(3).max(100),
  description: Joi.string().max(500),
  priority: Joi.string().valid('low', 'medium', 'high'),
  status: Joi.string().valid('pending', 'in-progress', 'completed'),
  dueDate: Joi.date()
}).min(1);

/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Create new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Task'
 *     responses:
 *       201:
 *         description: Task created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskResponse'
 *       400:
 *         description: Validation error
 */
 // Create task
router.post("/", auth, validate(taskSchema), async (req, res) => {
  try {
    const taskData = {
      ...req.body,
      user: req.user.id
    };
    const task = await Task.create(taskData);
    const populatedTask = await Task.findById(task._id).populate('user', 'name email');
    res.status(201).json(populatedTask);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get tasks (user's own or admin all)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TaskResponse'
 */
 // Get tasks (user own or admin all)
router.get("/", auth, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'user') {
      query.user = req.user.id;
    }
    const tasks = await Task.find(query).populate('user', 'name email').sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get single task
router.get("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      ...(req.user.role === 'user' ? { user: req.user.id } : {})
    }).populate('user', 'name email');
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update task
router.put("/:id", auth, validate(updateSchema), async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      ...(req.user.role === 'user' ? { user: req.user.id } : {})
    });
    if (!task) return res.status(404).json({ msg: "Task not found" });
    Object.assign(task, req.body);
    await task.save();
    const populatedTask = await Task.findById(task._id).populate('user', 'name email');
    res.json(populatedTask);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Delete task
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      ...(req.user.role === 'user' ? { user: req.user.id } : {})
    });
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json({ msg: "Task deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;

