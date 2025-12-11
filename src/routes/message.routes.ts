import { Router } from 'express';
import messageController from '../controllers/message.controller';
import { validateCreateMessage, validateUUIDParam, validateSessionIdParam } from '../middleware/validation';

const router = Router();

/**
 * @swagger
 * /api/messages:
 *   post:
 *     summary: Create a new message (chat message)
 *     tags: [Messages]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *               - sender
 *               - decisionSessionId
 *               - userId
 *             properties:
 *               content:
 *                 type: string
 *               sender:
 *                 type: string
 *                 enum: [user, assistant, system]
 *               decisionSessionId:
 *                 type: string
 *                 format: uuid
 *               userId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Message created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', validateCreateMessage, messageController.createMessage);

/**
 * @swagger
 * /api/messages/{id}:
 *   get:
 *     summary: Get message by ID
 *     tags: [Messages]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Message details
 *       404:
 *         description: Message not found
 */
router.get('/:id', validateUUIDParam, messageController.getMessageById);

/**
 * @swagger
 * /api/messages/session/{sessionId}:
 *   get:
 *     summary: Get all messages for a decision session
 *     tags: [Messages]
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: List of messages for the session
 */
router.get('/session/:sessionId', validateSessionIdParam, messageController.getMessagesBySessionId);

/**
 * @swagger
 * /api/messages/{id}:
 *   delete:
 *     summary: Delete message
 *     tags: [Messages]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Message deleted successfully
 *       404:
 *         description: Message not found
 */
router.delete('/:id', validateUUIDParam, messageController.deleteMessage);

export default router;
