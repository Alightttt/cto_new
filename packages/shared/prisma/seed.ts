import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@example.com',
    },
  });

  console.log('✅ Created demo user:', demoUser.name);

  // Create sample decision outcomes for better Future You responses
  const sampleOutcomes = [
    {
      userId: demoUser.id,
      decisionTitle: 'Should I change careers?',
      decisionDesc: 'I was considering switching from marketing to software development',
      outcome: 'I made the switch and it was one of the best decisions I ever made. It took 6 months of studying and practice, but now I have a career I love with much better work-life balance.',
      regretLevel: 2,
      lessons: 'Don\'t be afraid of starting over. The skills I learned in marketing actually helped me understand user needs better in tech.',
    },
    {
      userId: demoUser.id,
      decisionTitle: 'Should I move to a different city?',
      decisionDesc: 'I was deciding whether to stay close to family or move to a city with better job opportunities',
      outcome: 'I moved to the new city and it was challenging at first, but it opened up so many opportunities and helped me grow as a person.',
      regretLevel: 1,
      lessons: 'Sometimes you need to leave your comfort zone to discover what you\'re truly capable of.',
    },
    {
      userId: demoUser.id,
      decisionTitle: 'Should I start a business?',
      decisionDesc: 'I had an idea for a small online business but was worried about financial risk',
      outcome: 'I started the business while working part-time. It grew slowly but eventually became my main income source.',
      regretLevel: 3,
      lessons: 'Start small and don\'t quit your day job immediately. Test your idea with minimal investment first.',
    },
  ];

  for (const outcome of sampleOutcomes) {
    await prisma.decisionOutcome.create({
      data: outcome,
    });
  }

  console.log('✅ Created sample decision outcomes');

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });