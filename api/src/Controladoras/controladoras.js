const { Recipe, Diet } = require("../db");

const getDbInfo = async () => {
  const dbRecipes = await Recipe.findAll({
    include: {
      model: Diet,
      attributes: ["title"],
      through: {
        attributes: [],
      },
    },
  });

  return dbRecipes.map((e) => ({
    title: e.title,
    titleEs: e.titleEs,
    id: e.id,
    spoonacularId: e.spoonacularId,
    summary: e.summary,
    summaryEs: e.summaryEs,
    steps: e.steps || [],
    ingredients: e.ingredients || [],
    spoonacularScore: e.spoonacularScore,
    healthScore: e.healthScore,
    diets: (e.diets || []).map((diet) => diet.title),
    image: e.image,
    dishTypes: e.dishTypes || [],
    aggregateLikes: e.aggregateLikes,
    readyInMinutes: e.readyInMinutes,
    servings: e.servings,
    vegetarian: e.vegetarian,
    vegan: e.vegan,
    glutenFree: e.glutenFree,
    dairyFree: e.dairyFree,
    createdInDb: e.createdInDb,
  }));
};

const getAllRecipes = async () => {
  console.log("Consultando recetas desde PostgreSQL...");
  return await getDbInfo();
};

module.exports = {
  getAllRecipes,
};