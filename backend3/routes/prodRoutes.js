import express from "express";
import Prod from "../models/Prod.js";

const router = express.Router();

// CREATE
router.post("/", async(req, res) => {
    const product = new Schema(req.body);
    await Prod.save();
    res.json(product);
});

// READ
router.get("/", async(req, res) => {
    const products = await Prod.find(req.body);
    res.json(products);
});

// UPDATE
router.put("/:id", async(req, res) => {
    const update = await Prod.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(update);
});

// DELETE
router.delete("/:id", async(req, res) => {
    await Prod.findByIdAndDelete( req.params.id );
    res.json({ message: "Deleted Successfully" });
});

export default router;