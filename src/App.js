import React, { useEffect, useState } from "react";
import "./App.css";
import MyBook from "./components/modules/Mybook";
import Seo from "./components/global/Seo";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Siteconfig from "../src/components/data/Siteconfig.json";

// Mock GoogleAds component for demonstration
const GoogleAds = () => <div>Google Ads</div>;

const App = () => {
  const [siteData, setSiteData] = useState([]);

  useEffect(() => {
    const fetchSiteData = async () => {
      const sitesWithData = await Promise.all(
        Siteconfig.sites.map(async (site) => {
          const jsonData = await Promise.all(
            site.jsonData.map(async (path) => {
              const data = await import(
                /* webpackChunkName: "[request]" */ `${path}`
              );
              return data.default;
            })
          );
          return { ...site, jsonData: jsonData.flat() };
        })
      );
      setSiteData(sitesWithData);
    };

    fetchSiteData();
  }, []);

  return (
    <div className="app">
      <Router>
        <Routes>
          {siteData.map((site, index) => (
            <Route
              key={index}
              path={site.routePath}
              element={
                <>
                  <Seo data={site.objSeo} />
                  {site.showAds && <GoogleAds />}
                  <MyBook pages={site.jsonData} />
                </>
              }
            />
          ))}
        </Routes>
      </Router>
    </div>
  );
};

export default App;
