// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Home from './components/Home';
// import DetailsPage from './components/DetailsPage';
// import Navbar from './components/Navbar';


// const App = () => {
//   return (
//     <Navbar />
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/pokemon/:id" element={<DetailsPage/>} />
//     </Routes>
//   );
// };

// export default App;

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import DetailsPage from './components/DetailsPage';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar'; // ✅ Add this

const App = () => {
  return (
    <>
      <Navbar />
      <SearchBar /> {/* ✅ Show under navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon/:id" element={<DetailsPage />} />
      </Routes>
    </>
  );
};

export default App;
