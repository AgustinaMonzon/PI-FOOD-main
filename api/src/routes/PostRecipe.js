
const { Router } = require("express");
const { Diet, Recipe } = require("../db");

const router = Router();

router.post("/", async (req, res) => {
  try {
    const {
      title,
      summary,
      spoonacularScore,
      healthScore,
      steps,
      diets = [],
      image,
    } = req.body;

    // Validar los campos obligatorios antes de crear la receta
    if (!title || !title.trim()) {
      return res.status(400).json({
        error: "Debe ingresar el título para la receta",
      });
    }

    if (!summary || !summary.trim()) {
      return res.status(400).json({
        error: "Debe ingresar un resumen para la receta",
      });
    }

    if (!Array.isArray(diets)) {
      return res.status(400).json({
        error: "El campo diets debe ser una lista",
      });
    }

    // Crear la receta
    const recipeCreated = await Recipe.create({
      title: title.trim(),
      summary,
      spoonacularScore:
        spoonacularScore === "" ? null : spoonacularScore,
      healthScore: healthScore === "" ? null : healthScore,
      steps,
      image,
    });

    // Buscar y asociar las dietas seleccionadas
    const dietRecords = await Diet.findAll({
      where: {
        title: diets,
      },
    });

    await recipeCreated.addDiets(dietRecords);

    return res.status(201).json(recipeCreated);

  } catch (error) {
    console.error("Error al crear receta:", error);

    return res.status(500).json({
      error: "No se pudo crear la receta",
    });
  }
});

module.exports = router;
