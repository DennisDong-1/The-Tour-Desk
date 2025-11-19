// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "/modules/Home/Home.jsx";
// import ToursList from "./modules/Tours/ToursList";
// import Login from "/modules/Auth/Login.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./modules/Home/Home.jsx";
import Login from "./modules/Auth/Login.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/tours" element={<ToursList />} /> */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
