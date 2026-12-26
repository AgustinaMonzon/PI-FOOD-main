
import React, { Fragment, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getRecipes,
  filterRecipesbyDiets,
  orderByName,
  orderByScore,
  orderByLike,
  filterRecipesbyDishTypes,
} from "../../actions";

import Card from "../Card/Card";
import Paginado from "../Paginado/Paginado";
import NavBar from "../NavBar/NavBar";
import "./Home.css";

export default function Home() {
  const dispatch = useDispatch();

  const allRecipes = useSelector((state) => state.recipes);
  const recetas = useSelector((state) => state.allRecipes);
  const notFound = useSelector((state) => state.error);

  const [currentPage, setCurrentPage] = useState(1);
  const [recipesPerPage] = useState(9);

  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirtsRecipe = indexOfLastRecipe - recipesPerPage;

  const currentRecipe = allRecipes.slice(
    indexOfFirtsRecipe,
    indexOfLastRecipe
  );

  const paginado = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const [, setOrden] = useState("");

  useEffect(() => {
    dispatch(getRecipes());
  }, [dispatch]);

  function handleFilterRecipes(e) {
    dispatch(filterRecipesbyDiets(e.target.value));
    setCurrentPage(1);
  }

  function handleFiltersRecipes(e) {
    dispatch(filterRecipesbyDishTypes(e.target.value));
    setCurrentPage(1);
  }

  function handleOrderByName(e) {
    e.preventDefault();
    dispatch(orderByName(e.target.value));
    setCurrentPage(1);
    setOrden(e.target.value);
  }

  function handleOrderByScore(e) {
    e.preventDefault();
    dispatch(orderByScore(e.target.value));
    setCurrentPage(1);
    setOrden(e.target.value);
  }

  function handleOrderByLike(e) {
    e.preventDefault();
    dispatch(orderByLike(e.target.value));
    setCurrentPage(1);
    setOrden(e.target.value);
  }

  // Traducción visual de las dietas.
  const traducirDieta = (dieta) => {
    const traducciones = {
      "gluten free": "Sin gluten",
      "dairy free": "Sin lácteos",
      "lacto ovo vegetarian": "Ovolactovegetariana",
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

  // Traduce las etiquetas de dietas de las tarjetas.
  const traducirDietasTarjeta = (dietas) => {
    if (!dietas) return "";

    return dietas
      .split(",")
      .map((dieta) => traducirDieta(dieta.trim()))
      .join(", ");
  };

  return (
    <>
      <div className="home">
        <NavBar />

        <div>
          <div className="filtros">

            <select
              className="filtro1"
              defaultValue="sortByName"
              onChange={handleOrderByName}
            >
              <option value="sortByName" disabled>
                Ordenar por nombre
              </option>
              <option value="asc">A-Z</option>
              <option value="desc">Z-A</option>
            </select>

            <select
              className="filtro2"
              defaultValue="sortByScore"
              onChange={handleOrderByScore}
            >
              <option value="sortByScore" disabled>
                Ordenar por puntuación
              </option>
              <option value="high">Mayor puntuación</option>
              <option value="low">Menor puntuación</option>
            </select>

            <select
              className="like"
              defaultValue="sortByLike"
              onChange={handleOrderByLike}
            >
              <option value="sortByLike" disabled>
                Ordenar por votos
              </option>
              <option value="high">Más votadas</option>
              <option value="low">Menos votadas</option>
            </select>

            <select
              className="filtro3"
              defaultValue="all"
              onChange={handleFilterRecipes}
            >
              <option value="all">Todas las dietas</option>
              <option value="dairy free">Sin lácteos</option>
              <option value="gluten free">Sin gluten</option>
              <option value="lacto ovo vegetarian">
                Ovolactovegetariana
              </option>
              <option value="fodmap friendly">Baja en FODMAP</option>
              <option value="ketogenic">Cetogénica</option>
              <option value="paleolithic">Paleolítica</option>
              <option value="pescatarian">Pescetariana</option>
              <option value="primal">Primal</option>
              <option value="vegan">Vegana</option>
              <option value="vegetarian">Vegetariana</option>
              <option value="whole 30">Whole30</option>
            </select>

          </div>

          <div>
            <select
              className="Filtro4"
              defaultValue="all"
              onChange={handleFiltersRecipes}
            >
              <option value="all">Todos los tipos de plato</option>
              <option value="lunch">Almuerzo</option>
              <option value="main course">Plato principal</option>
              <option value="main dish">Plato principal</option>
              <option value="dinner">Cena</option>
              <option value="soup">Sopa</option>
              <option value="salad">Ensalada</option>
              <option value="side dish">Guarnición</option>
              <option value="morning meal">Comida matutina</option>
              <option value="brunch">Brunch</option>
              <option value="breakfast">Desayuno</option>
              <option value="condiment">Condimento</option>
              <option value="dip">Salsa para untar</option>
              <option value="sauce">Salsa</option>
              <option value="spread">Pasta para untar</option>
            </select>
          </div>
        </div>
      </div>

      <div className="paginado">
        <Paginado
          recipesPerPage={recipesPerPage}
          allRecipes={allRecipes.length}
          paginado={paginado}
        />
      </div>

      <div>
        {recetas.length === 0 ? (
          <div>
            <p id="not_found2"></p>
            <img
              alt="Cargando recetas"
              src="https://media3.giphy.com/media/M2kCXo31seejZyuCMZ/giphy.gif?cid=ecf05e4742klc07rcztt5vy9faupcpbozevdfpwwhgei3si0&rid=giphy.gif&ct=s"
              id="img"
            />
          </div>
        ) : notFound.length === 0 && allRecipes.length > 0 ? (
          <div className="card_container">
            {currentRecipe?.map((e) => (
              <Fragment key={e.id}>
                <Card
                  title={e.titleEs || e.title}
                  image={e.image}
                  diets={traducirDietasTarjeta(
                    Array.isArray(e.diets)
                      ? e.diets.join(", ")
                      : e.diets
                  )}
                  id={e.id}
                />
              </Fragment>
            ))}
          </div>
        ) : (
          <p id="not_found">No se encontraron recetas</p>
        )}
      </div>
    </>
  );
}
