import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.booking.deleteMany();
  await prisma.callbackRequest.deleteMany();
  await prisma.message.deleteMany();
  await prisma.vehicle.deleteMany();
  await prisma.course.deleteMany();
  await prisma.branch.deleteMany();

  const courses = await prisma.course.createMany({
    data: [
      { slug: "automobile", title: "Automobile (B)", description: "Standard car driving course for category B license.", licenseType: "automobile", durationWeeks: 4, requirements: "Minimum age 18, valid ID, medical certificate.", icon: "Car" },
      { slug: "motorcycle", title: "Motorcycle (A)", description: "Motorcycle riding and safety training.", licenseType: "motorcycle", durationWeeks: 3, requirements: "Minimum age 16, valid ID.", icon: "Bike" },
      { slug: "heavy-machinery", title: "Heavy Machinery", description: "Operation of excavators, loaders and heavy equipment.", licenseType: "heavy", durationWeeks: 6, requirements: "Minimum age 21, prior license recommended.", icon: "Truck" },
      { slug: "truck-bus", title: "Truck & Bus (C/D)", description: "Commercial driving for trucks and buses.", licenseType: "commercial", durationWeeks: 8, requirements: "Minimum age 21, category B license.", icon: "Bus" },
      { slug: "scooter", title: "Scooter", description: "Light scooter and moped training.", licenseType: "scooter", durationWeeks: 2, requirements: "Minimum age 16, valid ID.", icon: "Zap" },
    ],
  });

  const branches = await prisma.branch.createMany({
    data: [
      { name: "Main Branch - Bole", address: "Bole Road, Addis Ababa", phone: "+251 911 000 000", area: "Bole" },
      { name: "Megenagna Branch", address: "Megenagna Square, Addis Ababa", phone: "+251 911 111 111", area: "Megenagna" },
      { name: "Piassa Branch", address: "Piassa, Addis Ababa", phone: "+251 911 222 222", area: "Piassa" },
      { name: "CMC Branch", address: "CMC Area, Addis Ababa", phone: "+251 911 333 333", area: "CMC" },
    ],
  });

  const courseList = await prisma.course.findMany();
  const auto = courseList.find((c) => c.slug === "automobile")!;
  const moto = courseList.find((c) => c.slug === "motorcycle")!;
  const scooter = courseList.find((c) => c.slug === "scooter")!;

  await prisma.vehicle.createMany({
    data: [
      { name: "Toyota Vitz (Manual)", category: "Manual", courseId: auto.id, priceMin: 8000, priceMax: 12000 },
      { name: "Toyota Yaris (Automatic)", category: "Automatic", courseId: auto.id, priceMin: 10000, priceMax: 14000 },
      { name: "Honda CB125", category: "Bike", courseId: moto.id, priceMin: 4000, priceMax: 6000 },
      { name: "Vespa Scooter", category: "Scooter", courseId: scooter.id, priceMin: 3000, priceMax: 5000 },
    ],
  });

  console.log("Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
