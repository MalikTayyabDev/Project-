const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding...");

  // Clean up existing data
  await prisma.customer_order_product.deleteMany();
  await prisma.customer_order.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.merchant.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Users
  const hashedPassword = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.create({
    data: {
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  const user = await prisma.user.create({
    data: {
      email: "user@example.com",
      password: hashedPassword,
      role: "user",
    },
  });

  console.log("Users created:");
  console.log({ admin: admin.email, user: user.email });

  // 2. Create Merchants
  const merchant = await prisma.merchant.create({
    data: {
      name: "TechWorld Inc.",
      description: "Best electronics in town",
      email: "contact@techworld.com",
      phone: "123-456-7890",
      address: "123 Tech Street, Silicon Valley",
      status: "ACTIVE",
    },
  });

  console.log("Merchant created:", merchant.name);

  // 3. Create Categories
  const categoriesData = [
    { name: "Laptops" },
    { name: "Smartphones" },
    { name: "Headphones" },
    { name: "Accessories" },
    { name: "Cameras" },
  ];

  const categories = [];
  for (const cat of categoriesData) {
    const category = await prisma.category.create({
      data: cat,
    });
    categories.push(category);
  }

  console.log("Categories created:", categories.map((c) => c.name));

  // 4. Create Products
  const productsData = [
    {
      title: "MacBook Pro 16",
      slug: "macbook-pro-16",
      mainImage: "/laptop 1.png",
      price: 2499,
      rating: 5,
      description: "The most powerful MacBook Pro ever is here.",
      manufacturer: "Apple",
      inStock: 10,
      categoryId: categories.find((c) => c.name === "Laptops").id,
    },
    {
      title: "Dell XPS 13",
      slug: "dell-xps-13",
      mainImage: "/laptop 2.png",
      price: 1299,
      rating: 4,
      description: "The 13-inch laptop that can do it all.",
      manufacturer: "Dell",
      inStock: 15,
      categoryId: categories.find((c) => c.name === "Laptops").id,
    },
    {
      title: "iPhone 15 Pro",
      slug: "iphone-15-pro",
      mainImage: "/product1.webp",
      price: 999,
      rating: 5,
      description: "Titanium. So strong. So light. So Pro.",
      manufacturer: "Apple",
      inStock: 20,
      categoryId: categories.find((c) => c.name === "Smartphones").id,
    },
    {
      title: "Samsung Galaxy S24",
      slug: "samsung-galaxy-s24",
      mainImage: "/product2.webp",
      price: 899,
      rating: 4,
      description: "Galaxy AI is here.",
      manufacturer: "Samsung",
      inStock: 25,
      categoryId: categories.find((c) => c.name === "Smartphones").id,
    },
    {
      title: "Sony WH-1000XM5",
      slug: "sony-wh-1000xm5",
      mainImage: "/headphones 1.png",
      price: 399,
      rating: 5,
      description: "Industry-leading noise cancellation.",
      manufacturer: "Sony",
      inStock: 30,
      categoryId: categories.find((c) => c.name === "Headphones").id,
    },
     {
      title: "Sony Camera",
      slug: "sony-camera",
      mainImage: "/camera 1.png",
      price: 1299,
      rating: 5,
      description: "Capture the world.",
      manufacturer: "Sony",
      inStock: 5,
      categoryId: categories.find((c) => c.name === "Cameras").id,
    },
  ];

  for (const prod of productsData) {
    await prisma.product.create({
      data: {
        ...prod,
        merchantId: merchant.id,
      },
    });
  }

  console.log("Products created:", productsData.length);

  console.log("Seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
