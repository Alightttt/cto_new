import { PrismaClient } from '@fullstack-monorepo/shared';

const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Test basic connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    // Test query
    const result = await prisma.$queryRaw`SELECT version()`;
    console.log('✅ Database query executed successfully');
    console.log('📊 Database version:', result);

    // Test user model
    const userCount = await prisma.user.count();
    console.log('👥 Current user count:', userCount);

    await prisma.$disconnect();
    console.log('🎉 All tests passed!');
    
  } catch (error) {
    console.error('❌ Database test failed:', error);
    process.exit(1);
  }
}

testConnection();