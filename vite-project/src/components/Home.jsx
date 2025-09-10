import React from 'react';
import SearchBar from './SearchBar.jsX';

const Home = () => {
  return (
    <div>
      <div className="banner-wrapper">
        <img
          src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png"
          alt="Pokédex Banner"
          style={{ width: '250px', margin: '20px auto' }}
        />
      </div>
      <h1>Pokédex Explorer</h1>
      <SearchBar />
    </div>
  );
};

export default Home;
