import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import favoriteRoutes from "./routes/favorite.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

app.use(cors({
  origin: ["https://micro-market-theta.vercel.app", "http://localhost:5173"],
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/favorites", favoriteRoutes);

// Error Middleware
app.use(errorHandler);
export default app;
