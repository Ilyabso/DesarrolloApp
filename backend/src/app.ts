import express from "express";
import cors from "cors";

import productsRouter from "./routes/products.routes";
import ordersRouter from "./routes/orders.routes";
import recommendRouter from "./routes/recommend.routes";
import authRoutes from "./routes/auth.routes";

const app = express();
app.use(cors());
app.use(express.json());

// Rutas principales
app.use("/products", productsRouter);        // /products, /products/:id, /products/ranking
app.use("/pedir", ordersRouter);             // /pedir/:id
app.use("/recomendacion", recommendRouter);  // /recomendacion/:usuario
app.use("/auth", authRoutes);                // /auth/register, /auth/login

// Ping básico
app.get("/", (_req, res) => {
  res.json({ message: "API funcionando 🚀" });
});

export default app;
