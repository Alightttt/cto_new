import { UserModel } from '../models/User';
import { SessionModel } from '../models/Session';
import { OutcomeLogModel } from '../models/OutcomeLog';

export const seedDatabase = () => {
  console.log('🌱 Seeding database with sample data...');

  try {
    let user = UserModel.findByEmail('demo@example.com');
    
    if (!user) {
      user = UserModel.create({
        email: 'demo@example.com',
        notification_preference: 'email',
        email_notifications_enabled: true,
        in_app_notifications_enabled: true
      });
      console.log('✅ Created demo user');
    } else {
      console.log('ℹ️  Demo user already exists');
    }

    const existingLogs = OutcomeLogModel.findByUserId(user.id);
    if (existingLogs.length === 0) {
      const categories = ['Work', 'Exercise', 'Study', 'Meditation', 'Hobby'];
      const now = new Date();

      for (let i = 14; i >= 0; i--) {
        const sessionDate = new Date(now);
        sessionDate.setDate(sessionDate.getDate() - i);
        sessionDate.setHours(Math.floor(Math.random() * 12) + 8, 0, 0, 0);

        const category = categories[Math.floor(Math.random() * categories.length)];
        
        const session = SessionModel.create({
          user_id: user.id,
          category,
          scheduled_time: sessionDate.toISOString()
        });

        const followedPlan = Math.random() > 0.3;
        const regretLevel = followedPlan 
          ? Math.floor(Math.random() * 4)
          : Math.floor(Math.random() * 5) + 5;

        const logDate = new Date(sessionDate);
        logDate.setDate(logDate.getDate() + 1);
        logDate.setHours(10, 0, 0, 0);

        OutcomeLogModel.create({
          session_id: session.id,
          user_id: user.id,
          followed_plan: followedPlan,
          regret_level: regretLevel,
          notes: followedPlan 
            ? 'Session went well!' 
            : 'Could have been better, need to plan ahead next time.',
          logged_at: logDate.toISOString()
        });
      }

      const yesterdaySession = SessionModel.create({
        user_id: user.id,
        category: 'Work',
        scheduled_time: new Date(now.setDate(now.getDate() - 1)).toISOString()
      });

      console.log(`✅ Created 15 sample sessions and 14 outcome logs`);
      console.log(`✅ Created 1 session without outcome (for reminder testing)`);
    } else {
      console.log('ℹ️  Sample data already exists');
    }

    console.log('✨ Database seeding completed!');
    console.log(`\n👤 Demo User ID: ${user.id}`);
    console.log(`📧 Demo User Email: ${user.email}\n`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};
