import { Router } from "express";
import { leadAI } from "../controllers/agentController";
import { authMiddleware } from "../middleware/auth";

const router = Router();
router.get('/lead-ai/:id', authMiddleware, leadAI);

export default router;