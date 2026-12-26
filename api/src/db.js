
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

const { Sequelize } = require("sequelize");
const fs = require("fs");
const path = require("path");

const { DB_USER, DB_PASSWORD, DB_HOST, DATABASE_URL } = process.env;

const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, {
      logging: false,
      native: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    })
  : new Sequelize(
      `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/food`,
      {
        logging: false,
        native: false,
      }
    );

const basename = path.basename(__filename);

const modelDefiners = [];

fs.readdirSync(path.join(__dirname, "/models"))
  .filter(
    (file) =>
      file.indexOf(".") !== 0 && file !== basename && file.slice(-3) === ".js"
  )
  .forEach((file) => {
    modelDefiners.push(require(path.join(__dirname, "/models", file)));
  });

modelDefiners.forEach((model) => model(sequelize));

let entries = Object.entries(sequelize.models);
let capsEntries = entries.map((entry) => [
  entry[0][0].toUpperCase() + entry[1].name.slice(1),
  entry[1],
]);

sequelize.models = Object.fromEntries(capsEntries);

const { Recipe, Diet } = sequelize.models;

Diet.belongsToMany(Recipe, { through: "recipes_diets" });
Recipe.belongsToMany(Diet, { through: "recipes_diets" });

module.exports = {
  ...sequelize.models,
  conn: sequelize,
};
