import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import dairyRoutes from "./routes/dairy.js";
import animalRoutes from "./routes/animal.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json());


// routes
app.use("/api/dairies", dairyRoutes);
app.use("/api/animals", animalRoutes);

// connect MongoDB
mongoose
  .connect(process.env.MONGOOSE_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log(err));

// start server
