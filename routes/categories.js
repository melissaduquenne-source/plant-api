const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /categories
router.get("/", async (req, res) => {
    try {
        const categories = await db("categories");
        res.json(categories);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET /categories/:id/plants
router.get("/:id/plants", async (req, res) => {
    try {
        const category = await db("categories")
            .where("id", req.params.id)
            .first();

        if (!category) {
            return res.status(404).json({
                message: "Catégorie introuvable"
            });
        }

        const plants = await db("plants")
            .where("category_id", req.params.id);

        res.json(plants);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;