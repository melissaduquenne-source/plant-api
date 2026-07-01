const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /plants
router.get("/", async (req, res) => {
    try {
        const plants = await db("plants")
            .leftJoin("categories", "plants.category_id", "categories.id")
            .select(
                "plants.id",
                "plants.name",
                "plants.species",
                "plants.sunlight",
                "plants.watering",
                "plants.pet_friendly",
                "plants.height_cm",
                "categories.label as category"
            );

        res.json(plants);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
});

// GET /plants/:id
router.get("/:id", async (req, res) => {
    try {
        const plant = await db("plants")
            .where("id", req.params.id)
            .first();

        if (!plant) {
            return res.status(404).json({
                message: "Plante introuvable"
            });
        }

        res.json(plant);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// POST /plants
router.post("/", async (req, res) => {
    try {
        const nouvellePlante = {
            name: req.body.name,
            species: req.body.species,
            sunlight: req.body.sunlight,
            watering: req.body.watering,
            pet_friendly: req.body.pet_friendly,
            height_cm: req.body.height_cm,
            category_id: req.body.category_id
        };

        const [id] = await db("plants").insert(nouvellePlante);

        res.status(201).json({
            message: "Plante ajoutée avec succès",
            id: id
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// DELETE /plants/:id
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await db("plants")
            .where("id", req.params.id)
            .del();

        if (deleted === 0) {
            return res.status(404).json({
                message: "Plante introuvable"
            });
        }

        res.json({
            message: "Plante supprimée avec succès"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;