import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const dbPath = process.env.DATABASE_URL || 'file:./dev.db';
const adapter = new PrismaLibSql({
  url: dbPath,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Starting seed...');

  const user1 = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      email: 'alice@example.com',
      name: 'Alice Johnson',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      email: 'bob@example.com',
      name: 'Bob Smith',
    },
  });

  console.log('Created users:', { user1, user2 });

  const session1 = await prisma.decisionSession.create({
    data: {
      title: 'Should we migrate to microservices?',
      description: 'Evaluating the pros and cons of migrating our monolithic application',
      context: 'Current system has 50k active users, 5-year-old codebase',
      status: 'active',
      userId: user1.id,
    },
  });

  const session2 = await prisma.decisionSession.create({
    data: {
      title: 'Choose cloud provider for new project',
      description: 'Deciding between AWS, Azure, and GCP',
      context: 'Budget: $10k/month, need high availability',
      status: 'completed',
      userId: user2.id,
    },
  });

  console.log('Created decision sessions:', { session1, session2 });

  const message1 = await prisma.message.create({
    data: {
      content: 'What are the main benefits of microservices?',
      sender: 'user',
      decisionSessionId: session1.id,
      userId: user1.id,
    },
  });

  const message2 = await prisma.message.create({
    data: {
      content:
        'Microservices offer several benefits: 1) Independent deployment and scaling, 2) Technology diversity, 3) Better fault isolation, 4) Easier maintenance for large teams.',
      sender: 'assistant',
      decisionSessionId: session1.id,
      userId: user1.id,
    },
  });

  const message3 = await prisma.message.create({
    data: {
      content: 'What are the downsides?',
      sender: 'user',
      decisionSessionId: session1.id,
      userId: user1.id,
    },
  });

  const message4 = await prisma.message.create({
    data: {
      content:
        'Key challenges include: 1) Increased operational complexity, 2) Network latency, 3) Data consistency challenges, 4) More complex testing and debugging.',
      sender: 'assistant',
      decisionSessionId: session1.id,
      userId: user1.id,
    },
  });

  const message5 = await prisma.message.create({
    data: {
      content: 'Compare AWS, Azure, and GCP for our use case',
      sender: 'user',
      decisionSessionId: session2.id,
      userId: user2.id,
    },
  });

  const message6 = await prisma.message.create({
    data: {
      content:
        'For your budget and high availability needs: AWS offers the most mature ecosystem and global reach. Azure integrates well with Microsoft tools. GCP excels in data analytics and machine learning. All three can meet your requirements.',
      sender: 'assistant',
      decisionSessionId: session2.id,
      userId: user2.id,
    },
  });

  console.log('Created messages:', { message1, message2, message3, message4, message5, message6 });

  const outcome1 = await prisma.outcomeLog.create({
    data: {
      outcome: 'Decided to go with AWS',
      notes: 'AWS selected due to team familiarity and extensive documentation',
      decisionSessionId: session2.id,
      userId: user2.id,
    },
  });

  console.log('Created outcome logs:', { outcome1 });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
