
const server = require("./src/app.js");
const { conn } = require("./src/db.js");

const PORT = process.env.PORT || 3001;

conn.sync()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`API escuchando en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error al conectar con la base de datos:", error);
  });
