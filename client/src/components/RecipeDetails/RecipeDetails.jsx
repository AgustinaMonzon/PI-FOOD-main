
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getDetails,
  removeDetail,
  removeRecipe
} from "../../actions";
import "./RecipeDetails.css";

export default function Details(props) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDetails(props.match.params.id));
    dispatch(removeRecipe());

    return () => {
      dispatch(removeDetail());
    };
  }, [dispatch, props.match.params.id]);

  const myRecipe = useSelector((state) => state.detail);

  if (!myRecipe || myRecipe.length === 0) {
    return (
      <div className="recipe-loading">
        <p>Cargando receta...</p>
        <img
          src="https://media3.giphy.com/media/M2kCXo31seejZyuCMZ/giphy.gif?cid=ecf05e4742klc07rcztt5vy9faupcbpozevdfpwwhgei3si0&rid=giphy.gif&ct=s"
          alt="Cargando"
        />
      </div>
    );
  }

  const recipe = myRecipe[0];
  const titulo = recipe.titleEs || recipe.title;
  const resumen = recipe.summaryEs || recipe.summary;

  const mostrarLista = (valor) => {
    if (Array.isArray(valor)) {
      return valor.filter(
        (item) =>
          typeof item === "string" &&
          item.trim() !== ""
      );
    }

    if (
      typeof valor === "string" &&
      valor.trim() !== ""
    ) {
      return [valor];
    }

    return [];
  };

  // Convierte el resumen HTML en texto legible.
  const limpiarResumen = (html) => {
    if (!html) {
      return "No hay una descripción disponible.";
    }

    const documento = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    documento
      .querySelectorAll("script, style")
      .forEach((elemento) => {
        elemento.remove();
      });

    return documento.body.textContent
      .replace(/\s+/g, " ")
      .trim();
  };

  // Traduce las dietas.
  const traducirDieta = (dieta) => {
    const traducciones = {
      "gluten free": "Sin gluten",
      "dairy free": "Sin lácteos",
      "lacto ovo vegetarian": "Lacto-ovo vegetariana",
      "ovo vegetarian": "Ovo vegetariana",
      "lacto vegetarian": "Lacto vegetariana",
      vegetarian: "Vegetariana",
      vegan: "Vegana",
      paleo: "Paleolítica",
      primal: "Primal",
      pescatarian: "Pescetariana",
      ketogenic: "Cetogénica",
      "whole 30": "Whole30",
      "fodmap friendly": "Apta para FODMAP",
      paleolithic: "Paleolítica",
      "low fodmap": "Baja en FODMAP"
    };

    const clave = dieta.trim().toLowerCase();

    return traducciones[clave] || dieta;
  };

  // Traduce los tipos de plato.
  const traducirTipoPlato = (tipo) => {
    const traducciones = {
      "main course": "Plato principal",
      "side dish": "Guarnición",
      dessert: "Postre",
      appetizer: "Entrada",
      antipasti: "Antipasto",
      starter: "Entrada",
      soup: "Sopa",
      salad: "Ensalada",
      breakfast: "Desayuno",
      lunch: "Almuerzo",
      dinner: "Cena",
      snack: "Tentempié",
      beverage: "Bebida",
      drink: "Bebida",
      sauce: "Salsa",
      fingerfood: "Comida para comer con la mano",
      "finger food": "Comida para comer con la mano"
    };

    const clave = tipo.trim().toLowerCase();

    return traducciones[clave] || tipo;
  };

  const diets = mostrarLista(recipe.diets);
  const dishTypes = mostrarLista(recipe.dishTypes);
  const ingredients = mostrarLista(recipe.ingredients);
  const steps = mostrarLista(recipe.steps);

  return (
    <main className="recipe-page">
      <div className="recipe-detail">

        <section className="recipe-sidebar">

          <div className="recipe-image">
            <img
              src={recipe.image}
              alt={`Preparación de ${titulo}`}
            />
          </div>

          <h1>{titulo}</h1>

          <div className="recipe-stats">

            <div className="recipe-stat">
              <span>Tiempo de preparación</span>
              <strong>
                {recipe.readyInMinutes
                  ? `${recipe.readyInMinutes} minutos`
                  : "No disponible"}
              </strong>
            </div>

            <div className="recipe-stat">
              <span>Puntuación saludable</span>
              <strong>
                {recipe.healthScore ?? "No disponible"}
              </strong>
            </div>

            <div className="recipe-stat">
              <span>Votos</span>
              <strong>
                {recipe.aggregateLikes ?? "No disponible"}
              </strong>
            </div>

          </div>

          <div className="recipe-categories">

            <h3>Dietas</h3>

            <div className="recipe-tags">
              {diets.length > 0 ? (
                diets.map((diet, index) => (
                  <span key={`${diet}-${index}`}>
                    {traducirDieta(diet)}
                  </span>
                ))
              ) : (
                <span>No especificadas</span>
              )}
            </div>

            <h3>Tipo de plato</h3>

            <div className="recipe-tags">
              {dishTypes.length > 0 ? (
                dishTypes.map((type, index) => (
                  <span key={`${type}-${index}`}>
                    {traducirTipoPlato(type)}
                  </span>
                ))
              ) : (
                <span>No especificado</span>
              )}
            </div>

          </div>
        </section>

        <section className="recipe-content">

          <div className="recipe-section">
            <span className="recipe-eyebrow">
              PREPARACIÓN
            </span>

            <h2>Ingredientes</h2>

            {ingredients.length > 0 ? (
              <ul className="recipe-ingredients">
                {ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            ) : (
              <p className="recipe-unavailable">
                Los ingredientes no están disponibles para esta receta.
              </p>
            )}
          </div>

          <div className="recipe-section">
            <span className="recipe-eyebrow">
              CONOCÉ EL PLATO
            </span>

            <h2>Sobre esta receta</h2>

            <p className="recipe-summary">
              {limpiarResumen(resumen)}
            </p>
          </div>

          <div className="recipe-section">
            <span className="recipe-eyebrow">
              PASO A PASO
            </span>

            <h2>Instrucciones</h2>

            {steps.length > 0 ? (
              <ol className="recipe-steps">
                {steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            ) : (
              <p className="recipe-unavailable">
                Las instrucciones no están disponibles para esta receta.
              </p>
            )}
          </div>

        </section>
      </div>

      <div className="recipe-return">
        <Link to="/home">
          <button id="buttonReturn">
            Volver a las recetas
          </button>
        </Link>
      </div>
    </main>
  );
}
