import { Router } from 'express';
import outcomeLogController from '../controllers/outcome-log.controller';
import { validateCreateOutcomeLog, validateUUIDParam, validateSessionIdParam } from '../middleware/validation';

const router = Router();

/**
 * @swagger
 * /api/outcome-logs:
 *   post:
 *     summary: Create a new outcome log
 *     tags: [Outcome Logs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - outcome
 *               - decisionSessionId
 *               - userId
 *             properties:
 *               outcome:
 *                 type: string
 *               notes:
 *                 type: string
 *               decisionSessionId:
 *                 type: string
 *                 format: uuid
 *               userId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Outcome log created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', validateCreateOutcomeLog, outcomeLogController.createOutcomeLog);

/**
 * @swagger
 * /api/outcome-logs/{id}:
 *   get:
 *     summary: Get outcome log by ID
 *     tags: [Outcome Logs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Outcome log details
 *       404:
 *         description: Outcome log not found
 */
router.get('/:id', validateUUIDParam, outcomeLogController.getOutcomeLogById);

/**
 * @swagger
 * /api/outcome-logs/session/{sessionId}:
 *   get:
 *     summary: Get all outcome logs for a decision session
 *     tags: [Outcome Logs]
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of outcome logs for the session
 */
router.get(
  '/session/:sessionId',
  validateSessionIdParam,
  outcomeLogController.getOutcomeLogsBySessionId
);

/**
 * @swagger
 * /api/outcome-logs/{id}:
 *   delete:
 *     summary: Delete outcome log
 *     tags: [Outcome Logs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Outcome log deleted successfully
 *       404:
 *         description: Outcome log not found
 */
router.delete('/:id', validateUUIDParam, outcomeLogController.deleteOutcomeLog);

export default router;
