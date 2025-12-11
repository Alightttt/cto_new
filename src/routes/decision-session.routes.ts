import { Router } from 'express';
import decisionSessionController from '../controllers/decision-session.controller';
import {
  validateCreateDecisionSession,
  validateUpdateDecisionSession,
  validateUUIDParam,
  validateUserIdParam,
} from '../middleware/validation';

const router = Router();

/**
 * @swagger
 * /api/decision-sessions:
 *   post:
 *     summary: Create a new decision session
 *     tags: [Decision Sessions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - userId
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               context:
 *                 type: string
 *               userId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Decision session created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', validateCreateDecisionSession, decisionSessionController.createSession);

/**
 * @swagger
 * /api/decision-sessions:
 *   get:
 *     summary: Get all decision sessions
 *     tags: [Decision Sessions]
 *     responses:
 *       200:
 *         description: List of decision sessions
 */
router.get('/', decisionSessionController.getAllSessions);

/**
 * @swagger
 * /api/decision-sessions/{id}:
 *   get:
 *     summary: Get decision session by ID with messages and outcome logs
 *     tags: [Decision Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Decision session details
 *       404:
 *         description: Decision session not found
 */
router.get('/:id', validateUUIDParam, decisionSessionController.getSessionById);

/**
 * @swagger
 * /api/decision-sessions/{id}:
 *   put:
 *     summary: Update decision session
 *     tags: [Decision Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               context:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [active, completed, archived]
 *     responses:
 *       200:
 *         description: Decision session updated successfully
 *       404:
 *         description: Decision session not found
 */
router.put(
  '/:id',
  validateUUIDParam,
  validateUpdateDecisionSession,
  decisionSessionController.updateSession
);

/**
 * @swagger
 * /api/decision-sessions/{id}:
 *   delete:
 *     summary: Delete decision session
 *     tags: [Decision Sessions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Decision session deleted successfully
 *       404:
 *         description: Decision session not found
 */
router.delete('/:id', validateUUIDParam, decisionSessionController.deleteSession);

/**
 * @swagger
 * /api/decision-sessions/user/{userId}:
 *   get:
 *     summary: Get decision sessions by user ID
 *     tags: [Decision Sessions]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of decision sessions for the user
 */
router.get('/user/:userId', validateUserIdParam, decisionSessionController.getSessionsByUserId);

/**
 * @swagger
 * /api/decision-sessions/status/{status}:
 *   get:
 *     summary: Get decision sessions by status
 *     tags: [Decision Sessions]
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [active, completed, archived]
 *     responses:
 *       200:
 *         description: List of decision sessions with the specified status
 */
router.get('/status/:status', decisionSessionController.getSessionsByStatus);

export default router;
