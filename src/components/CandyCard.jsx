import React from "react";
import "./CandyCard.css";

const CandyCard = ({ candy }) => {
  return (
    <div className="card">
      <img src={candy.canImage} alt="Aero chocolate" />
      <h3>{candy.brand}</h3>
      <p>{candy.descrip.slice(0, 103) + "..."}</p>
    </div>
  );
};

export default CandyCard;
