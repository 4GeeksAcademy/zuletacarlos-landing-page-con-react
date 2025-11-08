import React from "react";
import { Navbar } from "../components/navbar.jsx";
import { Jumbotron } from "./jumbotron.jsx";
import { Card } from "./card.jsx";

const Home = () => {
	const cardsData = [
		{ nombre: "Instalaciones eléctricas", info: "Servicios residenciales y comerciales." },
		{ nombre: "Energía solar", info: "Soluciones sostenibles y rentables." },
		{ nombre: "Domótica", info: "Automatiza tu hogar con tecnología inteligente." },
		{ nombre: "Mantenimiento", info: "Prevención y corrección de fallas eléctricas." }
	];

	return (
		<>
			<Navbar />
			<Jumbotron />
			<div className="container mt-5">
				<div className="row">
					{cardsData.map((item, index) => (
						<div className="col-lg-3 col-md-6 col-12" key={index}>
							<Card nombre={item.nombre} info={item.info} />
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export default Home;

