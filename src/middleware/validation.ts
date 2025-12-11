import { Request, Response, NextFunction } from 'express';
import { body, param, query, validationResult } from 'express-validator';

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};

export const validateCreateUser = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('name').notEmpty().trim().withMessage('Name is required'),
  handleValidationErrors,
];

export const validateCreateDecisionSession = [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('description').optional().trim(),
  body('context').optional().trim(),
  body('userId').notEmpty().isUUID().withMessage('Valid userId is required'),
  handleValidationErrors,
];

export const validateUpdateDecisionSession = [
  body('title').optional().trim().notEmpty(),
  body('description').optional().trim(),
  body('context').optional().trim(),
  body('status')
    .optional()
    .isIn(['active', 'completed', 'archived'])
    .withMessage('Status must be active, completed, or archived'),
  handleValidationErrors,
];

export const validateCreateMessage = [
  body('content').notEmpty().trim().withMessage('Content is required'),
  body('sender')
    .isIn(['user', 'assistant', 'system'])
    .withMessage('Sender must be user, assistant, or system'),
  body('decisionSessionId')
    .notEmpty()
    .isUUID()
    .withMessage('Valid decisionSessionId is required'),
  body('userId').notEmpty().isUUID().withMessage('Valid userId is required'),
  handleValidationErrors,
];

export const validateCreateOutcomeLog = [
  body('outcome').notEmpty().trim().withMessage('Outcome is required'),
  body('notes').optional().trim(),
  body('decisionSessionId')
    .notEmpty()
    .isUUID()
    .withMessage('Valid decisionSessionId is required'),
  body('userId').notEmpty().isUUID().withMessage('Valid userId is required'),
  handleValidationErrors,
];

export const validateUUIDParam = [
  param('id').isUUID().withMessage('Valid UUID is required'),
  handleValidationErrors,
];

export const validateSessionIdParam = [
  param('sessionId').isUUID().withMessage('Valid session ID is required'),
  handleValidationErrors,
];

export const validateUserIdParam = [
  param('userId').isUUID().withMessage('Valid user ID is required'),
  handleValidationErrors,
];

export const validatePagination = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  handleValidationErrors,
];
