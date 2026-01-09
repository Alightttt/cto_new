import cron from 'node-cron';
import { SessionModel } from '../models/Session';
import { UserModel } from '../models/User';
import { ReminderLogModel } from '../models/ReminderLog';
import emailService from '../services/emailService';

export const startReminderJob = () => {
  const cronSchedule = process.env.CRON_SCHEDULE || '0 9 * * *';
  
  console.log(`📅 Reminder job scheduled with cron: ${cronSchedule}`);

  cron.schedule(cronSchedule, async () => {
    console.log('🔄 Running reminder job...');
    await sendReminders();
  });

  if (process.env.NODE_ENV === 'development') {
    console.log('🔧 Dev mode: Running initial reminder check...');
    sendReminders();
  }
};

export const sendReminders = async () => {
  try {
    const sessionsNeedingFollowUp = SessionModel.getSessionsNeedingFollowUp();
    console.log(`Found ${sessionsNeedingFollowUp.length} sessions needing follow-up`);

    for (const session of sessionsNeedingFollowUp) {
      const existingReminder = ReminderLogModel.findBySessionId(session.id);
      if (existingReminder) {
        console.log(`⏭️  Skipping session ${session.id} - reminder already sent`);
        continue;
      }

      const user = UserModel.findById(session.user_id);
      if (!user) {
        console.log(`❌ User not found for session ${session.id}`);
        continue;
      }

      if (user.email_notifications_enabled && 
          (user.notification_preference === 'email' || user.notification_preference === 'both')) {
        try {
          await emailService.sendReminderEmail(user.email, {
            category: session.category,
            scheduledTime: session.scheduled_time
          });

          ReminderLogModel.create({
            session_id: session.id,
            user_id: user.id,
            status: 'sent'
          });

          console.log(`✅ Reminder sent to ${user.email} for session ${session.id}`);
        } catch (error) {
          console.error(`❌ Failed to send reminder for session ${session.id}:`, error);
          ReminderLogModel.create({
            session_id: session.id,
            user_id: user.id,
            status: 'failed'
          });
        }
      } else {
        console.log(`⏭️  User ${user.id} has email notifications disabled`);
      }
    }

    console.log('✅ Reminder job completed');
  } catch (error) {
    console.error('❌ Error in reminder job:', error);
  }
};
