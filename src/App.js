import React, { useEffect, useState } from "react";
import "./App.css";
import MyBook from "./components/modules/Mybook";
import ListSites from "./components/modules/ListSites";
import Seo from "./components/global/Seo";
import SocialMedia from "./components/modules/SocialMedia";
import GoogleAds from "./components/modules/GoogleAds";
import ThreeImages from "./components/modules/ThreeImages";
import data from './components/data/flings.json';
import ImageComponent from './components/modules/ImageByText';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Siteconfig from "./components/data/Siteconfig.json";

// Mock GoogleAds component for demonstration
// const GoogleAds = () => <div>Google Ads</div>;

const App = () => {
  const [siteData, setSiteData] = useState([]);

  useEffect(() => {
    const fetchSiteData = async () => {
      const sitesWithData = await Promise.all(
        Siteconfig.sites.map(async (site) => {
          if (window.location.pathname.includes(site.routePath)) {
            const jsonData = await Promise.all(
              site.jsonData.map(async (path) => {
                const data = await import(
                  /* webpackChunkName: "[request]" */ `${path}`
                );
                return data.default;
              })
            );
            return { ...site, jsonData: jsonData.flat() };
          }
        })
      );
      let newArray = [];
      sitesWithData.forEach((ele) => {
        if (ele) {
          let data = [];
          let obj = {};
          ele.jsonData.forEach((jd, i) => {
            data.push(...jd.data);
            if (i === ele.jsonData.length - 1) {
              obj = { ...jd, data: [...data] };
            }
          });

          newArray.push({ ...ele, jsonData: obj });
        }
      });
      setSiteData(newArray);
    };

    fetchSiteData();
  }, []);

  return (
    <div className="app">
      <Router>
        <Routes>
          <Route
            path="/assets"
            element={<ListSites siteList={Siteconfig.siteList} />}
          />
          {siteData.map((site, index) => (
            <Route
              key={index}
              path={site.routePath}
              element={
                <>
                  <Seo data={site.objSeo} />
                  <div className="content-wrapper">
                    <MyBook pages={site.jsonData} />
                    {site.showAds && (
                      <div className="ads-container">
                        <GoogleAds />
                      </div>
                    )}
                    <SocialMedia site={site} />
                  </div>
                </>
              }
            />
          ))}
        </Routes>
      </Router>
      <ImageComponent />
      
    </div>
  );
  return (
    <div>
    <ThreeImages images={data.data.images} />
  </div>
  );

};

export default App;
