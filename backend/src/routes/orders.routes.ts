import { Router } from "express";
import { placeOrder } from "../controllers/orders.controller";

const router = Router();

router.post("/:id", placeOrder); // /pedir/:id (id de usuario)
export default router;
