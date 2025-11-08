import React from "react";

export const jumbotron = () => {
  return (
    <header className="bg-light py-5">
      <div className="container text-center">
        <h1 className="fw-bold">A Warm Welcome!</h1>
        <p className="lead mb-4">
          Bienvenido a mi landing page con React. Aquí puedes aprender cómo crear componentes dinámicos y reutilizables.
        </p>
        <a href="#" className="btn btn-primary btn-lg">Call to action!</a>
      </div>
    </header>
  );
};
