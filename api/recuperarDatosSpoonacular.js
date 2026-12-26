
const { conn, Recipe } = require("./src/db");
const fs = require("fs");
const path = require("path");

const API_KEY = process.env.SPOONACULAR_API_KEY;
const LIMITE_POR_TANDA = 5;

const esperar = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function recuperarDatos() {
  if (!API_KEY) {
    throw new Error("No se encontró la clave de API en la sesión.");
  }

  const archivo = path.join(__dirname, "data", "recetas.json");
  const contenido = JSON.parse(fs.readFileSync(archivo, "utf8"));
  const recetas = contenido.results;

  let consultadas = 0;
  let actualizadas = 0;
  let omitidas = 0;
  let sinDatos = 0;

  try {
    for (const receta of recetas) {
      if (consultadas >= LIMITE_POR_TANDA) break;

      const registro = await Recipe.findOne({
        where: { spoonacularId: receta.id },
      });

      if (!registro) {
        console.log(`No existe en la base de datos: ${receta.id}`);
        continue;
      }

      const tieneIngredientes =
        Array.isArray(registro.ingredients) &&
        registro.ingredients.length > 0;

      const tienePasos =
        Array.isArray(registro.steps) &&
        registro.steps.length > 0;

    if (tieneIngredientes || tienePasos) {
  omitidas++;
  continue;
}

      await esperar(1100);

      try {
        const url = new URL(
          `https://api.spoonacular.com/recipes/${receta.id}/information`
        );
        url.searchParams.set("includeNutrition", "false");
        url.searchParams.set("apiKey", API_KEY);

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
          console.log(`Error API ${respuesta.status} en receta ${receta.id}`);

          if (respuesta.status === 401 || respuesta.status === 402) {
            console.log("Proceso detenido por autenticación o cuota.");
            break;
          }

          continue;
        }

        const datos = await respuesta.json();
        consultadas++;

        const ingredientes = Array.isArray(datos.extendedIngredients)
          ? datos.extendedIngredients
              .map((item) => item.original || item.originalString || item.name)
              .filter(Boolean)
          : [];

        const pasos = Array.isArray(datos.analyzedInstructions)
          ? datos.analyzedInstructions
              .flatMap((grupo) => grupo.steps || [])
              .map((item) => item.step)
              .filter(Boolean)
          : [];

        const cambios = {};

        if (!tieneIngredientes && ingredientes.length > 0) {
          cambios.ingredients = ingredientes;
        }

        if (!tienePasos && pasos.length > 0) {
          cambios.steps = pasos;
        }

        if (Object.keys(cambios).length > 0) {
          await registro.update(cambios, {
            fields: Object.keys(cambios),
          });

          actualizadas++;
          console.log(
            `Actualizada: ${datos.title || receta.title} | Ingredientes: ${cambios.ingredients?.length || 0} | Pasos: ${cambios.steps?.length || 0}`
          );
        } else {
          sinDatos++;
          console.log(`Sin datos disponibles: ${receta.id}`);
        }
      } catch (error) {
        console.log(`Error en receta ${receta.id}: ${error.message}`);
      }
    }

    console.log("\nResumen de esta tanda:");
    console.log("Consultas realizadas:", consultadas);
    console.log("Recetas actualizadas:", actualizadas);
    console.log("Recetas omitidas:", omitidas);
    console.log("Recetas sin datos:", sinDatos);
  } finally {
    await conn.close();
  }
}

recuperarDatos().catch(async (error) => {
  console.error("Error general:", error.message);
  try {
    await conn.close();
  } catch (_) {}
  process.exitCode = 1;
});
