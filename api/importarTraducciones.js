require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { Recipe, conn } = require("./src/db");

const importarTraducciones = async () => {
  try {
    await conn.authenticate();

    const rutaArchivo = path.join(__dirname, "data", "traducciones.json");
    const traducciones = JSON.parse(
      fs.readFileSync(rutaArchivo, "utf8")
    );

    let actualizadas = 0;
    let noEncontradas = 0;

    for (const traduccion of traducciones) {
      const [cantidad] = await Recipe.update(
        {
          titleEs: traduccion.titleEs,
          summaryEs: traduccion.summaryEs,
        },
        {
          where: {
            id: traduccion.id,
            createdInDb: false,
          },
        }
      );

      if (cantidad > 0) {
        actualizadas++;
      } else {
        noEncontradas++;
      }
    }

    console.log("Importación finalizada.");
    console.log(`Recetas actualizadas: ${actualizadas}`);
    console.log(`Recetas no encontradas: ${noEncontradas}`);
  } catch (error) {
    console.error("Error al importar traducciones:", error);
  } finally {
    await conn.close();
  }
};

importarTraducciones();