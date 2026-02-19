import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/product.model.js";
import User from "./models/user.model.js";
import bcrypt from "bcryptjs";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Old data cleared...");

    // Product base data (realistic titles)
    const productNames = [
      "iPhone 15 Pro Max",
      "Samsung Galaxy S24 Ultra",
      "MacBook Pro M3",
      "Dell XPS Laptop",
      "Sony WH-1000XM5 Headphones",
      "Apple Watch Series 9",
      "iPad Air",
      "Logitech MX Master Mouse",
      "Gaming Mechanical Keyboard",
      "4K Ultra HD Smart TV",
      "Nike Air Max Shoes",
      "Adidas Running Shoes",
      "Puma Sneakers",
      "Bluetooth Speaker",
      "Wireless Earbuds",
      "DSLR Camera",
      "Smart Fitness Band",
      "Gaming Monitor 27-inch",
      "Portable SSD 1TB",
      "USB-C Hub",
    ];

    const categories = [
      "Electronics",
      "Fashion",
      "Gadgets",
      "Accessories",
      "Wearables",
    ];

    // Generate 100 products dynamically
    const products = Array.from({ length: 100 }, (_, index) => {
      const randomName =
        productNames[Math.floor(Math.random() * productNames.length)];
      const randomCategory =
        categories[Math.floor(Math.random() * categories.length)];
      const randomPrice = Math.floor(Math.random() * 2000) + 50;

      return {
        title: `${randomName} ${index + 1}`,
        price: randomPrice,
        description: `High-quality ${randomCategory} product with premium features. Product number ${
          index + 1
        }.`,
        image: `https://picsum.photos/seed/product${index}/400/300`,
      };
    });

    // Insert products
    await Product.insertMany(products);
    console.log("100 Products inserted successfully!");

    // Create users
    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.create([
      {
        name: "Test User",
        email: "user@test.com",
        password: hashedPassword,
      },
      {
        name: "Admin User",
        email: "admin@test.com",
        password: hashedPassword,
      },
    ]);

    console.log("Users inserted successfully!");
    console.log("Seeding completed 🚀");

    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedData();
