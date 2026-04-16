;

import express from "express";
import { registerDairy, loginDairy, updateDairyProfile, changeDairyPassword, deleteDairyAccount, getDairyProfileById } from "../controllers/dairy.js";
import { protect } from "../middlewares/auth.js";


const router = express.Router();

 router.post("/registerDairy", registerDairy);   
 router.post("/loginDairy", loginDairy);
 router.get("/dairy/:id", protect,getDairyProfileById);
 router.put("/dairy/:id", protect, updateDairyProfile);
 router.delete("/dairy/:id", protect, deleteDairyAccount);
 router.post("/change-password", protect, changeDairyPassword);

 

export default router;