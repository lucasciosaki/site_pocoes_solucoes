import express from "express";
import { getPotions, createPotion, deletePotion } from "../controllers/potion.controller.js";

const router = express.Router();

router.get("/potions", getPotions);
router.post("/potions", createPotion);
router.delete("/potions/:id", deletePotion);

export default router;
