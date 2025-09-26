import { Router } from "express";
import { recommendForUser } from "../controllers/recommend.controller";

const router = Router();

router.get("/:usuario", recommendForUser);  // /recomendacion/:usuario
export default router;
