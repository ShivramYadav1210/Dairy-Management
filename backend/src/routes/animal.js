import express from "express";
import {
  createAnimal,
  getAnimals,
  getAnimalById,
  updateAnimal,
  deleteAnimal,
} from "../controllers/animal.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// Create animal
router.post("/addAnimal", protect, createAnimal);

// Get all animals or filter by dairy
router.get("/animalList/:dairyId", protect, getAnimals);

// Get single animal
router.get("/animalListDetails/:id", protect, getAnimalById);

// Update animal
router.put("/animalListDetails/:id", protect, updateAnimal);

// Delete animal
router.delete("/animalListDetails/:id", protect, deleteAnimal);

export default router;
