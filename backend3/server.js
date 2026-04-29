import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import prodRoutes from "./routes/prodRoutes.js";

dotenv.config();
const PORT = process.env.PORT;
const URL = process.env.URL;

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/routes", prodRoutes);

mongoose.connect(URL)
        .then(() => console.log("MongoDB Connected"))
        .catch((error) => console.log(error));

app.listen(PORT, () => {
    console.log(`Server Running at Port: ${PORT}`)
});