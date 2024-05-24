import React from "react";

const MapAndCard = (pageText) => {
  return (
    <>
      <h3>INNER WHEEL DISTRICTS IN INDIA</h3>
      <img
        src="/images/innerwheel/map2.png"
        alt="A"
        style={{ height: "270px", backgroundColor: "grey", width: "350px" }}
      />

      <div class="card-group pt-1 " style={{ height: "170px" }}>
        <div class="card">
          <div class="card-body">
            <h6 class="card-title">Association Statistics</h6>
            <ul class="ps-1">
              <li className="text-start">
                New clubs: <strong>62</strong>
              </li>
              <li className="text-start">
                Total Members: <strong>56,902</strong>
              </li>
              <li className="text-start">
                Total clubs: <strong>1724</strong>
              </li>
            </ul>
          </div>
        </div>
        <div class="card">
          <div class="card-body">
            <h6 class="card-title">IIW Statistics</h6>
            <ul class="ps-1">
              <li className="text-start">
                Countries:<strong>100</strong>
              </li>
              <li className="text-start">Districts:</li>
              <li className="text-start">
                Clubs:<strong>4000</strong>
              </li>
              <li className="text-start">
                Members:<strong>1,20,000</strong>
              </li>
            </ul>
          </div>
        </div>
        <div class="card">
          <div class="card-body">
            <h6 class="card-title">District 317 statistics</h6>
            <ul class="ps-1">
              <li className="text-start">
                Number of clubs:<strong>70</strong>
              </li>
              <li className="text-start">
                Number of Members:<strong>3096</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
export default MapAndCard;
