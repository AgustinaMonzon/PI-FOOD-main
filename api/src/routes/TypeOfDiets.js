
const { Router } = require("express");
const { Diet } = require("../db");

const router = Router();

router.get("/", async (req, res) => {
  try {
    const diets = await Diet.findAll({
      order: [["title", "ASC"]],
    });

    res.status(200).json(diets);
  } catch (error) {
    console.error("Error al obtener las dietas:", error);
    res.status(500).json({
      error: "No se pudieron obtener las dietas.",
    });
  }
});

module.exports = router;
