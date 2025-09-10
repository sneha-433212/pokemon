import React from 'react';
import { Link } from 'react-router-dom';

const PokemonCard = ({ pokemon }) => {
  return (
    <div className="pokemon-card">
      <Link to={`/pokemon/${pokemon.name}`}>
        <h3>{pokemon.name.toUpperCase()}</h3>
      </Link>
    </div>
  );
};

export default PokemonCard;
