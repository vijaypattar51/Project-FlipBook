import React, { useEffect, useState } from "react";
import "./App.css";
import MyBook from "./components/modules/Mybook"; // ensure the import path is correct
import flipbookData from "../src/components/data/innerWheel.json"; // move JSON files to src/data
import flipbookData01 from "../src/components/data/innerWheel01.json";
import flipbookData02 from "../src/components/data/innerWheel02.json";
import amoghrmc from "../src/components/data/amoghrmc.json";
import Seo from "./components/global/Seo";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import GoogleAds from "./components/modules/GoogleAds";

const App = () => {
  const fullflipbookData = flipbookData.concat(flipbookData01, flipbookData02);
  const objSeo = {
    title: "HappyNenapu - Inner wheel district 317",
    keywords:
      "digital flipbook, happy nenapu, digital diary, memories, Inner wheel district 317",
    pathSlug: "/innerWheel",
    description:
      "The Inner Wheel is the World's Second Largest women's organization and comprises of the women folk of Rotarians.",
  };
  const objamoghrmc = {
    title: " HappyNenapu-Amogh RMC - Ready Mix Concrete",
    keywords:
      "RCC pipes, Solid blocks, Hollow Blocks, RMC, Construction ,digital flipbook, happy nenapu, digital diary, memories",
    pathSlug: "/amoghrmc",
    description:
      "Provide highest quality concrete and to exceed our customers expectation through excellent service and continuous improvements.Located in Bagalkot area",
  };

  return (
    <div className="app">
      {/* <GoogleAds /> */}
      <Router>
        <Routes>
          <Route
            path="/assets/innerWheel"
            element={
              <>
                <Seo data={objSeo} />
                <MyBook pages={fullflipbookData} />
              </>
            }
          />
          <Route
            path="/assets/amoghrmc"
            element={
              <>
                <Seo data={objamoghrmc} />
                <MyBook pages={amoghrmc} />{" "}
              </>
            }
          />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
