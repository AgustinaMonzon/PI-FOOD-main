const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  sequelize.define("recipe", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    titleEs: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    summaryEs: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    spoonacularId: {
      type: DataTypes.BIGINT,
      unique: true,
      allowNull: true,
    },
    summary: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    spoonacularScore: {
      type: DataTypes.FLOAT,
    },
    healthScore: {
      type: DataTypes.INTEGER,
    },
    steps: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
    },
    image: {
      type: DataTypes.TEXT,
    },
    ingredients: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
    },
    dishTypes: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
    },
    aggregateLikes: {
      type: DataTypes.INTEGER,
    },
    readyInMinutes: {
      type: DataTypes.INTEGER,
    },
    servings: {
      type: DataTypes.INTEGER,
    },
    vegetarian: {
      type: DataTypes.BOOLEAN,
    },
    vegan: {
      type: DataTypes.BOOLEAN,
    },
    glutenFree: {
      type: DataTypes.BOOLEAN,
    },
    dairyFree: {
      type: DataTypes.BOOLEAN,
    },
    createdInDb: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  });
};