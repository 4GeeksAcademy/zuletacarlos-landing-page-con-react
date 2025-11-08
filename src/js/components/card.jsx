import React from "react";

export const card = (props) => {
  return (
    <div className="card h-100 text-center shadow-sm" style={{ width: "18rem" }}>
      <img
        src="https://picsum.photos/200/300"
        className="card-img-top"
        alt={props.nombre}
      />
      <div className="card-body">
        <h5 className="card-title">{props.nombre}</h5>
        <p className="card-text">{props.info}</p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </div>
    </div>
  );
};
