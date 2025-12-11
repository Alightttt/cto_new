import { Router } from 'express';
import userRoutes from './user.routes';
import decisionSessionRoutes from './decision-session.routes';
import messageRoutes from './message.routes';
import outcomeLogRoutes from './outcome-log.routes';

const router = Router();

router.use('/users', userRoutes);
router.use('/decision-sessions', decisionSessionRoutes);
router.use('/messages', messageRoutes);
router.use('/outcome-logs', outcomeLogRoutes);

export default router;
