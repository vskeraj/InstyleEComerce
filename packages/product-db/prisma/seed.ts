import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { PrismaClient } from "../generated/prisma/client.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Categories (6 total)
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "clothing" },
      update: {},
      create: { name: "Clothing", slug: "clothing" },
    }),
    prisma.category.upsert({
      where: { slug: "shoes" },
      update: {},
      create: { name: "Shoes", slug: "shoes" },
    }),
    prisma.category.upsert({
      where: { slug: "accessories" },
      update: {},
      create: { name: "Accessories", slug: "accessories" },
    }),
    prisma.category.upsert({
      where: { slug: "bags" },
      update: {},
      create: { name: "Bags", slug: "bags" },
    }),
    prisma.category.upsert({
      where: { slug: "jackets" },
      update: {},
      create: { name: "Jackets", slug: "jackets" },
    }),
    prisma.category.upsert({
      where: { slug: "dresses" },
      update: {},
      create: { name: "Dresses", slug: "dresses" },
    }),
  ]);

  console.log("Created categories:", categories.map((c) => c.slug).join(", "));

  // Products (colors: simple names; sizes: xxs–xxl; images: { color: url })
  const products = [
    {
      name: "Classic White Tee",
      shortDescription: "Essential cotton t-shirt",
      description: "Soft, breathable cotton t-shirt. A wardrobe staple for every season. Regular fit.",
      price: 2499,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "black", "gray"],
      images: {
        white: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        black: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800",
        gray: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800",
      },
      categorySlug: "clothing",
    },
    {
      name: "Slim Fit Chinos",
      shortDescription: "Comfortable everyday chinos",
      description: "Versatile slim-fit chinos in a durable cotton blend. Perfect for smart-casual looks.",
      price: 5999,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["green", "blue", "gray", "black"],
      images: {
        green: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
        blue: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
        gray: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
        black: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
      },
      categorySlug: "clothing",
    },
    {
      name: "Basic Hoodie",
      shortDescription: "Cozy pullover hoodie",
      description: "Soft fleece hoodie with kangaroo pocket. Perfect for casual days and layering.",
      price: 4999,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["gray", "black", "blue"],
      images: {
        gray: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        black: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        blue: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
      },
      categorySlug: "clothing",
    },
    {
      name: "Cotton Sweater",
      shortDescription: "Classic knit sweater",
      description: "Warm and soft cotton knit. Timeless crewneck style for cool weather.",
      price: 5499,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "black", "gray", "red"],
      images: {
        white: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
        black: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
        gray: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
        red: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
      },
      categorySlug: "clothing",
    },
    {
      name: "Jogger Pants",
      shortDescription: "Relaxed fit joggers",
      description: "Comfortable jogger pants with elastic waist and cuffs. Great for lounging or casual wear.",
      price: 3999,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "gray", "blue"],
      images: {
        black: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800",
        gray: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800",
        blue: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800",
      },
      categorySlug: "clothing",
    },
    {
      name: "Polo Shirt",
      shortDescription: "Classic cotton polo",
      description: "Breathable piqué cotton polo. Smart-casual staple for any wardrobe.",
      price: 3499,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "black", "blue", "green"],
      images: {
        white: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800",
        black: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800",
        blue: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800",
        green: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800",
      },
      categorySlug: "clothing",
    },
    {
      name: "Leather Sneakers",
      shortDescription: "Minimal leather sneakers",
      description: "Clean, minimal sneakers in premium leather. Lightweight and comfortable for all-day wear.",
      price: 8999,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "black"],
      images: {
        white: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        black: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      },
      categorySlug: "shoes",
    },
    {
      name: "Running Shoes",
      shortDescription: "Lightweight running shoes",
      description: "Cushioned running shoes for daily runs. Breathable upper and responsive sole.",
      price: 7999,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "black", "blue"],
      images: {
        white: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        black: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        blue: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      },
      categorySlug: "shoes",
    },
    {
      name: "Slip-On Loafers",
      shortDescription: "Comfortable slip-on loafers",
      description: "Easy slip-on loafers in soft leather. Perfect for smart-casual occasions.",
      price: 6499,
      sizes: ["s", "m", "l", "xl"],
      colors: ["black", "brown"],
      images: {
        black: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800",
        brown: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800",
      },
      categorySlug: "shoes",
    },
    {
      name: "Canvas Low-Tops",
      shortDescription: "Casual canvas sneakers",
      description: "Classic canvas low-top sneakers. Lightweight and versatile for everyday wear.",
      price: 4499,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "black", "red"],
      images: {
        white: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
        black: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
        red: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      },
      categorySlug: "shoes",
    },
    {
      name: "Ankle Boots",
      shortDescription: "Classic ankle boots",
      description: "Sturdy ankle boots with a subtle heel. Ideal for autumn and winter.",
      price: 8999,
      sizes: ["s", "m", "l", "xl"],
      colors: ["black", "brown"],
      images: {
        black: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
        brown: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      },
      categorySlug: "shoes",
    },
    {
      name: "Wool Beanie",
      shortDescription: "Warm winter beanie",
      description: "Cozy wool blend beanie. Keeps you warm and stylish in cold weather.",
      price: 1999,
      sizes: ["s", "m", "l"],
      colors: ["black", "gray", "blue", "red"],
      images: {
        black: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
        gray: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
        blue: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
        red: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
      },
      categorySlug: "accessories",
    },
    {
      name: "Canvas Backpack",
      shortDescription: "Everyday canvas backpack",
      description: "Durable canvas backpack with laptop sleeve. Ideal for work or weekend trips.",
      price: 4499,
      sizes: ["s", "m", "l", "xl"],
      colors: ["black", "green"],
      images: {
        black: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        green: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      },
      categorySlug: "accessories",
    },
    {
      name: "Leather Belt",
      shortDescription: "Classic leather belt",
      description: "Genuine leather belt with brushed buckle. Fits most waist sizes.",
      price: 2999,
      sizes: ["s", "m", "l", "xl"],
      colors: ["black", "brown"],
      images: {
        black: "https://images.unsplash.com/photo-1624222247344-550fb60583c2?w=800",
        brown: "https://images.unsplash.com/photo-1624222247344-550fb60583c2?w=800",
      },
      categorySlug: "accessories",
    },
    {
      name: "Silk Scarf",
      shortDescription: "Lightweight silk scarf",
      description: "Soft silk scarf in a versatile size. Adds a touch of elegance to any outfit.",
      price: 2499,
      sizes: ["m"],
      colors: ["red", "blue", "green", "black"],
      images: {
        red: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
        blue: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
        green: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
        black: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800",
      },
      categorySlug: "accessories",
    },
    {
      name: "Sunglasses",
      shortDescription: "UV protection sunglasses",
      description: "Classic frame sunglasses with UV400 protection. Lightweight and durable.",
      price: 1999,
      sizes: ["m"],
      colors: ["black", "brown"],
      images: {
        black: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
        brown: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
      },
      categorySlug: "accessories",
    },
    {
      name: "Leather Tote",
      shortDescription: "Structured leather tote",
      description: "Spacious leather tote with inner pockets. Perfect for work or travel.",
      price: 6999,
      sizes: ["s", "m", "l"],
      colors: ["black", "brown", "red"],
      images: {
        black: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
        brown: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
        red: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
      },
      categorySlug: "bags",
    },
    {
      name: "Crossbody Bag",
      shortDescription: "Compact crossbody bag",
      description: "Small crossbody bag with adjustable strap. Ideal for essentials on the go.",
      price: 3499,
      sizes: ["s", "m"],
      colors: ["black", "white", "red"],
      images: {
        black: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        white: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        red: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      },
      categorySlug: "bags",
    },
    {
      name: "Messenger Bag",
      shortDescription: "Classic messenger bag",
      description: "Durable messenger bag with flap closure. Laptop compartment included.",
      price: 5499,
      sizes: ["s", "m", "l"],
      colors: ["black", "gray", "blue"],
      images: {
        black: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        gray: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        blue: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      },
      categorySlug: "bags",
    },
    {
      name: "Weekend Duffel",
      shortDescription: "Travel duffel bag",
      description: "Roomy duffel with shoulder strap. Great for gym or short trips.",
      price: 4999,
      sizes: ["m", "l", "xl"],
      colors: ["black", "gray", "blue"],
      images: {
        black: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        gray: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        blue: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      },
      categorySlug: "bags",
    },
    {
      name: "Clutch Bag",
      shortDescription: "Evening clutch",
      description: "Elegant clutch with magnetic closure. Perfect for special occasions.",
      price: 2999,
      sizes: ["m"],
      colors: ["black", "red", "gray"],
      images: {
        black: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800",
        red: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800",
        gray: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800",
      },
      categorySlug: "bags",
    },
    {
      name: "Denim Jacket",
      shortDescription: "Classic denim jacket",
      description: "Timeless denim jacket in medium wash. Versatile layering piece.",
      price: 6499,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["blue", "black"],
      images: {
        blue: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
        black: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      },
      categorySlug: "jackets",
    },
    {
      name: "Puffer Jacket",
      shortDescription: "Lightweight puffer",
      description: "Quilted puffer jacket with hood. Warm yet packable for cold days.",
      price: 8999,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "gray", "blue"],
      images: {
        black: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
        gray: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
        blue: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
      },
      categorySlug: "jackets",
    },
    {
      name: "Bomber Jacket",
      shortDescription: "Casual bomber jacket",
      description: "Ribbed-collar bomber in soft fabric. Easy to layer over tees or hoodies.",
      price: 7499,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "green", "gray"],
      images: {
        black: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
        green: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
        gray: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
      },
      categorySlug: "jackets",
    },
    {
      name: "Trench Coat",
      shortDescription: "Classic trench coat",
      description: "Double-breasted trench with belt. A timeless outerwear staple.",
      price: 12999,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "gray", "brown"],
      images: {
        black: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
        gray: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
        brown: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
      },
      categorySlug: "jackets",
    },
    {
      name: "Fleece Zip-Up",
      shortDescription: "Cozy fleece jacket",
      description: "Soft fleece zip-up with stand collar. Perfect for cool mornings or hikes.",
      price: 4999,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["gray", "blue", "red", "black"],
      images: {
        gray: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        blue: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        red: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        black: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
      },
      categorySlug: "jackets",
    },
    {
      name: "Midi Dress",
      shortDescription: "Elegant midi dress",
      description: "Flowing midi dress with a flattering fit. Ideal for brunch or events.",
      price: 6999,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "red", "blue"],
      images: {
        black: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        red: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        blue: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      },
      categorySlug: "dresses",
    },
    {
      name: "Summer Sundress",
      shortDescription: "Light sundress",
      description: "Breathable sundress with a relaxed fit. Perfect for warm weather.",
      price: 4499,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "blue", "red", "green"],
      images: {
        white: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        blue: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        red: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        green: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      },
      categorySlug: "dresses",
    },
    {
      name: "Wrap Dress",
      shortDescription: "Flattering wrap dress",
      description: "Wrap-front dress that suits many body types. Easy to dress up or down.",
      price: 5999,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "red", "blue", "green"],
      images: {
        black: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        red: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        blue: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        green: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      },
      categorySlug: "dresses",
    },
    {
      name: "Maxi Dress",
      shortDescription: "Long maxi dress",
      description: "Floor-length maxi dress in soft fabric. Comfortable and stylish.",
      price: 6499,
      sizes: ["xs", "s", "m", "l", "xl", "xxl"],
      colors: ["black", "gray", "red"],
      images: {
        black: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        gray: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        red: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      },
      categorySlug: "dresses",
    },
    {
      name: "Shirt Dress",
      shortDescription: "Casual shirt dress",
      description: "Button-front shirt dress with a belt. Works from office to weekend.",
      price: 5499,
      sizes: ["xxs", "xs", "s", "m", "l", "xl", "xxl"],
      colors: ["white", "blue", "gray"],
      images: {
        white: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        blue: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        gray: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
      },
      categorySlug: "dresses",
    },
  ];

  await prisma.product.deleteMany({});
  await prisma.product.createMany({ data: products });

  console.log(`Created ${products.length} products`);
  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
