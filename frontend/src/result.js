import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./App.css";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const prediction = location.state?.prediction;

  const isFault = prediction && prediction.toLowerCase() !== "no fault";

  return (
    <div className="app-container">
      <h1 className="title">Fault Detection Result</h1>

      <div className="result-box">
        {prediction !== undefined ? (
          <>
            {/* <h2 className="result-subtitle">Detected Fault</h2> */}
            <div className={`result-output ${isFault ? "fault" : "no-fault"}`}>
              {prediction.toUpperCase()}
            </div>
          </>
        ) : (
          <p>No prediction available</p>
        )}

        <button className="back-btn" onClick={() => navigate("/")}>Back</button>
      </div>
    </div>
  );
}

export default Result;
