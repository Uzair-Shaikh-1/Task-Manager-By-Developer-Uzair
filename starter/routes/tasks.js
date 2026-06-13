const express = require("express")
const router = express.Router()

const { getAllTasks, createTasks, getTasks, updateTasks, deleteTasks } = require("../controller/tasks")

/**
 * @openapi
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated unique MongoDB ID
 *           example: "64a82f3b9c1d4e2a8b5c7d9f"
 *         name:
 *           type: string
 *           description: The title description of your task
 *           example: "shake and 23bake"
 *         completed:
 *           type: boolean
 *           default: false
 *           description: Status flag of the task
 *           example: true
 */

/**
 * @openapi
 * /api/v1/tasks:
 *   post:
 *     tags:
 *       - Task Manager
 *     summary: Create a new Task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "shake and 23bake"
 *               completed:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Task Created Successfully
 *       400:
 *         description: Invalid Input Data
 *   get:
 *     tags:
 *       - Task Manager
 *     summary: Get all Tasks
 *     responses:
 *       200:
 *         description: Successfully fetched all tasks
 */
router.route("/").post(createTasks).get(getAllTasks)

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   get:
 *     tags:
 *       - Task Manager
 *     summary: Get Single Task
 *     parameters:
 *       - name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task found
 *       404:
 *         description: Task not found
 *   patch:
 *     tags:
 *       - Task Manager
 *     summary: Update Task
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               completed:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Task updated successfully
 *   delete:
 *     tags:
 *       - Task Manager
 *     summary: Delete Task
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted successfully
 */
router.route("/:id").get(getTasks).patch(updateTasks).delete(deleteTasks)

module.exports = router