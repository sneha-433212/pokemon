import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { base_url } from '../api/base_url';
import { getPokemon } from '../api/End_point';

const DetailsPage = () => {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    axios
      .get(`${base_url}${getPokemon(id)}`)
      .then((res) => setPokemon(res.data))
      .catch(() => setPokemon(null));
  }, [id]);

  return (
    <div>
      {pokemon && (
        <div className="pokemon-details">
          <h2>{pokemon.name.toUpperCase()}</h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p><strong>Types:</strong> {pokemon.types.map(t => t.type.name).join(', ')}</p>
          <p><strong>Abilities:</strong> {pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
          <h4>Stats:</h4>
          <ul>
            {pokemon.stats.map(stat => (
              <li key={stat.stat.name}>
                {stat.stat.name}: {stat.base_stat}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DetailsPage;
