const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function insertDemoUser() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  const demoUser = {
    email: "admin@example.com",
    password: hashedPassword,
    role: "admin",
  };

  await prisma.user.upsert({
    where: {
      email: "admin@example.com",
    },
    update: {},
    create: demoUser,
  });

  console.log("Demo admin user inserted successfully!");
  console.log("Email: admin@example.com");
  console.log("Password: admin123");
}

insertDemoUser()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
