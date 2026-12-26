require("dotenv").config();

const { Recipe, conn } = require("./src/db");
const fs = require("fs");
const path = require("path");

const prepararTraducciones = async () => {
  try {
    await conn.authenticate();

    const recetas = await Recipe.findAll({
      where: {
  createdInDb: false,
  titleEs: null,
},
      attributes: ["id", "title", "summary"],
      order: [["title", "ASC"]],
      limit: 10,
    });

    const traducciones = recetas.map((receta) => ({
      id: receta.id,
      title: receta.title,
      titleEs: "",
      summary: receta.summary,
      summaryEs: "",
    }));

    const rutaArchivo = path.join(__dirname, "data", "traducciones.json");

    fs.writeFileSync(
      rutaArchivo,
      JSON.stringify(traducciones, null, 2),
      "utf8"
    );

    console.log(`Se exportaron ${traducciones.length} recetas.`);
    console.log(`Archivo creado: ${rutaArchivo}`);
  } catch (error) {
    console.error("Error al preparar las traducciones:", error);
  } finally {
    await conn.close();
  }
};

prepararTraducciones();