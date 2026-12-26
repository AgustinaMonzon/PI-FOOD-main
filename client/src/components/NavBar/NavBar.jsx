
import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import "./NavBar.css";

export default function NavBar() {
  function handleClick() {
    window.location.reload();
  }

  return (
    <div className="navbar">
      <div>
        <Link to="/recipe" className="navbar_boton1">
          Crear Receta
        </Link>
      </div>

      <div>
        <button
          className="navbar_boton2"
          type="button"
          onClick={handleClick}
        >
          Recargar recetas
        </button>
      </div>

      <div className="navbar_searchbar">
        <SearchBar />
      </div>
    </div>
  );
}
