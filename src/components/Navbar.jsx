import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          {" "}
          {/* * / = loads default page**/}
          <a href="/">Home</a>{" "}
        </li>
        <li>
          {" "}
          <a href="/popular">Popular</a>{" "}
        </li>
        <li>
          {" "}
          <a href="/TopRated">Top Rated</a>{" "}
        </li>
        <li>
          {" "}
          <a href="/candy">Concessions</a>{" "}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
