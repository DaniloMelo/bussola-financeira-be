import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.role.upsert({
    where: { name: "USER" },
    update: {},
    create: {
      name: "USER",
      description: "Default user",
    },
  });

  await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: {
      name: "ADMIN",
      description: "System administrator",
    },
  });

  await prisma.user.create({
    data: {
      name: "admin",
      email: "admin@email.com",
      isActive: true,
      userCredentials: {
        create: {
          passwordHash:
            "$2a$12$/HFMFA9GVi/RRK4QW3r0ieTYWkyprQTFbXYBACoMzkPTexQk9rePu", // password123
          activationCode: "123456",
        },
      },
      roles: {
        connect: {
          name: "ADMIN",
        },
      },
    },
  });

  await prisma.user.create({
    data: {
      id: "cd43e5f9-53d1-4f5a-b0a6-5afc6bfc1d09",
      name: "teste",
      email: "teste@email.com",
      isActive: true,
      userCredentials: {
        create: {
          passwordHash:
            "$2a$12$eSr/g572Ht5GdpABxd2Q1e5A8tzY.7EvGogej64VQn3v4rpFl5l9y", // password123
          activationCode: "123456",
        },
      },
      roles: {
        connect: {
          name: "USER",
        },
      },
    },
  });

  await prisma.income.create({
    data: {
      description: "Salário",
      amount: 5000000, // 5.000,00
      category: "SALARY",
      date: "2027-01-01T10:30:00.000Z",
      current: true,
      // recurring: true,
      userId: "cd43e5f9-53d1-4f5a-b0a6-5afc6bfc1d09",
    },
  });

  // await prisma.expense.create({
  //   data: {
  //     description: "Netflix",
  //     amount: 10000, // 100,00
  //     category: "Bill",
  //     date: "2027-01-01T10:30:00.000Z",
  //     month: 1,
  //     // recurring: true,
  //     userId: "cd43e5f9-53d1-4f5a-b0a6-5afc6bfc1d09",
  //   },
  // });

  // await prisma.expense.create({
  //   data: {
  //     description: "Conta de Luz",
  //     amount: 20000, // 200,00
  //     category: "Bill",
  //     date: "2027-01-01T10:30:00.000Z",
  //     month: 1,
  //     // recurring: false,
  //     userId: "cd43e5f9-53d1-4f5a-b0a6-5afc6bfc1d09",
  //   },
  // });

  // await prisma.expense.create({
  //   data: {
  //     description: "Conta de Luz",
  //     amount: 15000, // 150,00
  //     category: "Bill",
  //     date: "2027-02-01T10:30:00.000Z",
  //     month: 2,
  //     // recurring: false,
  //     userId: "cd43e5f9-53d1-4f5a-b0a6-5afc6bfc1d09",
  //   },
  // });

  await prisma.applicationSetting.create({
    data: {
      key: "last_upstash_email_sent",
      value: "2026-11-18T22:35:46.441Z",
      category: "APPLICATION",
    },
  });
}

void (async () => {
  try {
    await main();
    console.log("🟢 Database successfully seeded");
  } catch (e) {
    console.error("🔴 Error on seeding database: ", e);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
})();
