
import React from "react";
import { Link } from "react-router-dom";
import "./Card.css";

export default function Card({ title, image, diets, id }) {
  const dietas = Array.isArray(diets)
    ? diets
    : typeof diets === "string"
      ? diets.split(",").map((dieta) => dieta.trim()).filter(Boolean)
      : [];

  return (
    <article className="card">
      <div className="card_info">
        <h3>{title}</h3>
      </div>

      <div className="card_info2">
        <h5>
          Dietas:{" "}
          {dietas.length > 0
            ? dietas.join(", ")
            : "No especificadas"}
        </h5>
      </div>

      <div className="card_img">
        <img
          src={image}
          alt={`Imagen de ${title}`}
          loading="lazy"
        />
      </div>

      <Link to={`/recipes/${id}`}>
        <button className="card_button" type="button">
          Ver receta
        </button>
      </Link>
    </article>
  );
}
