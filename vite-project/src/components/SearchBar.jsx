// import { useNavigate } from 'react-router-dom';
// import { useState } from 'react';

// const SearchBar = () => {
//   const [input, setInput] = useState('');
//   const navigate = useNavigate();

//   const changeHandler = (e) => {
//     setInput(e.target.value);
//   };

//   const submitHandler = (e) => {
//     e.preventDefault();
//     if (input) {
//       navigate(`/pokemon/${input}`);
//     }
//   };

//   return (
//     <>
//       <form onSubmit={submitHandler}>
//         <input
//           type="text"
//           placeholder="Search Pokémon"
//           value={input}
//           onChange={changeHandler}
//         /><br /><br />
//         <button type="submit">Search</button>
//       </form>
//     </>
//   );
// };

// export default SearchBar;

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './SearchBar.css';

const SearchBar = () => {
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  const changeHandler = (e) => {
    setInput(e.target.value);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (input.trim()) {
      navigate(`/pokemon/${input.trim().toLowerCase()}`);
    }
  };

  return (
    <div className="searchbar-container">
      <form onSubmit={submitHandler} className="searchbar-form">
        <input
          type="text"
          placeholder="Search Pokémon"
          value={input}
          onChange={changeHandler}
          className="searchbar-input"
        />
        <button type="submit" className="searchbar-button">Search</button>
      </form>
    </div>
  );
};

export default SearchBar;

