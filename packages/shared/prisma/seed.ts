import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create sample users
  const sampleUsers = [
    {
      email: 'john.doe@example.com',
      name: 'John Doe',
      password: 'hashed_password_123',
    },
    {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      password: 'hashed_password_456',
    },
    {
      email: 'bob.johnson@example.com',
      name: 'Bob Johnson',
      password: 'hashed_password_789',
    },
  ];

  for (const user of sampleUsers) {
    const createdUser = await prisma.user.create({
      data: user,
    });
    console.log(`✅ Created user: ${createdUser.name} (${createdUser.email})`);
  }

  // Create sample health checks
  const healthChecks = [
    {
      service: 'API Service',
      status: 'healthy',
      message: 'API service is running normally',
    },
    {
      service: 'Database',
      status: 'healthy',
      message: 'Database connection is active',
    },
    {
      service: 'Web App',
      status: 'healthy',
      message: 'Web application is accessible',
    },
  ];

  for (const healthCheck of healthChecks) {
    const createdHealthCheck = await prisma.healthCheck.create({
      data: healthCheck,
    });
    console.log(`✅ Created health check: ${createdHealthCheck.service}`);
  }

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });