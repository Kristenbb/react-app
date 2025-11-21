import { Route, Routes } from "react-router-dom";
import "./App.css";
import Candies from "./Candies.jsx";
import CandyList from "./components/CandyList.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home";
import PopularList from "./components/PopularList.jsx";
import TopRated from "./components/TopRated.jsx";

function App() {
  const name = "Kristen";

  return (
    <>
      <header>
        <h1>Movie Categories by {name}</h1>
        <p>What's new? What's popular? What's playing? Find out here!</p>
      </header>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/popular" element={<PopularList />} />
          <Route path="/toprated" element={<TopRated />} />
          <Route path="/candy" element={<CandyList />} />
        </Routes>
      </main>
      <div class="container"></div>
      <Footer />
    </>
  );
}

export default App;
