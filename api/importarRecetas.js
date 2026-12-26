
const { conn, Recipe, Diet } = require("./src/db");
const fs = require("fs");
const path = require("path");

async function importarRecetas() {
  try {
    const archivo = path.join(__dirname, "data", "recetas.json");
    const contenido = JSON.parse(fs.readFileSync(archivo, "utf8"));

    const recetas = contenido.results;

    if (!Array.isArray(recetas)) {
      throw new Error("El archivo no contiene una lista válida de recetas.");
    }

    console.log(`Se encontraron ${recetas.length} recetas para importar.`);

    let importadas = 0;
    let existentes = 0;

    for (const receta of recetas) {
      const [registro, creado] = await Recipe.findOrCreate({
        where: { spoonacularId: receta.id },
        defaults: {
          title: receta.title,
          spoonacularId: receta.id,
          summary: receta.summary || "Sin descripción disponible.",
          spoonacularScore: receta.spoonacularScore ?? null,
          healthScore: receta.healthScore ?? null,
          steps: [],
          ingredients: [],
          image: receta.image || "",
          dishTypes: receta.dishTypes || [],
          aggregateLikes: receta.aggregateLikes ?? null,
          readyInMinutes: receta.readyInMinutes ?? null,
          servings: receta.servings ?? null,
          vegetarian: receta.vegetarian ?? null,
          vegan: receta.vegan ?? null,
          glutenFree: receta.glutenFree ?? null,
          dairyFree: receta.dairyFree ?? null,
          createdInDb: false,
        },
      });

      if (!creado) {
        existentes++;
        continue;
      }

      const dietas = Array.isArray(receta.diets) ? receta.diets : [];

      for (const nombreDieta of dietas) {
        const [dieta] = await Diet.findOrCreate({
          where: { title: nombreDieta },
        });

        await registro.addDiet(dieta);
      }

      importadas++;

      console.log(`Importada: ${receta.title}`);
    }

    console.log("\nImportación finalizada.");
    console.log(`Recetas nuevas: ${importadas}`);
    console.log(`Recetas ya existentes: ${existentes}`);
    console.log(`Total procesadas: ${importadas + existentes}`);
  } catch (error) {
    console.error("Error durante la importación:", error);
    process.exitCode = 1;
  } finally {
    await conn.close();
  }
}

importarRecetas();
