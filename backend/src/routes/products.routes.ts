import { Router } from "express";
import { getProducts, getProductById, getRanking } from "../controllers/products.controller";

const router = Router();

router.get("/ranking", getRanking);  // /products/ranking
router.get("/", getProducts);        // /products
router.get("/:id", getProductById);  // /products/:id

export default router;
