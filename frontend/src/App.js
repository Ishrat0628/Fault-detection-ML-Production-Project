import React, { useState } from "react";
import "./App.css"; // Import the CSS file
import { useNavigate } from "react-router-dom";
function App() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
  Ua1:"", Ub1:"", Uc1:"",
  Ua2:"", Ub2:"", Uc2:"",
  Ua3:"", Ub3:"", Uc3:"",
  Ia1:"", Ib1:"", Ic1:"",
  Ia2:"", Ib2:"", Ic2:"",
  Ia3:"", Ib3:"", Ic3:"",
  Ia4:"", Ib4:"", Ic4:"",
  Ia5:"", Ib5:"", Ic5:"",
  line:"",
  position:""
});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  // 🔹 Convert numeric inputs to numbers
  const payload = { ...formData };

  Object.keys(payload).forEach((key) => {
    if (key !== "line") {
      payload[key] = Number(payload[key]);
    }
  });

  // 🔹 Safety check
  if (!payload.line) {
    alert("Please select a Line");
    return;
  }

  const response = await fetch("http://localhost:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  console.log("Backend response:", result);

  if (result.prediction !== undefined) {
    // ✅ Navigate to Result page instead of alert
    navigate("/result", {
      state: { prediction: result.prediction },
    });
  } else {
    alert(`Error: ${result.error}`);
  }
};


  return (
    <div className="app-container">
      <h1 className="title">
        <span>Fault Detection</span>
      </h1>

      <span className="run run-left" style={{ animationDelay: "0s" }}></span>
      <span className="run run-right" style={{ animationDelay: "0.2s" }}></span>
      <span className="run run-left" style={{ animationDelay: "0.4s" }}></span>
      <span className="run run-right" style={{ animationDelay: "0.6s" }}></span>
      <span className="run run-left" style={{ animationDelay: "0.8s" }}></span>
      <span className="run run-right" style={{ animationDelay: "1s" }}></span>
      <span className="run run-left" style={{ animationDelay: "1.2s" }}></span>
      <span className="run run-right" style={{ animationDelay: "1.4s" }}></span>
      <span className="run run-left" style={{ animationDelay: "1.6s" }}></span>
      <span className="run run-right" style={{ animationDelay: "1.8s" }}></span>
      <span className="run run-left" style={{ animationDelay: "2s" }}></span>
      <span className="run run-right" style={{ animationDelay: "2.2s" }}></span>
      <span className="run run-left" style={{ animationDelay: "2.4s" }}></span>
      <span className="run run-right" style={{ animationDelay: "2.6s" }}></span>
      <span className="run run-left" style={{ animationDelay: "2.8s" }}></span>
      <span className="run run-right" style={{ animationDelay: "3s" }}></span>
      <span className="run run-left" style={{ animationDelay: "3.2s" }}></span>
      <span className="run run-right" style={{ animationDelay: "3.4s" }}></span>
      <span className="run run-left" style={{ animationDelay: "3.6s" }}></span>
      <span className="run run-right" style={{ animationDelay: "3.8s" }}></span>
      <span className="run run-left" style={{ animationDelay: "4s" }}></span>
      <span className="run run-right" style={{ animationDelay: "4.2s" }}></span>

      <div className="form-container">
  <form onSubmit={handleSubmit}>

  {/* ===== Ua1 Ub1 Uc1 ===== */}
  <div className="form-group"><label>Ua1:
    <input type="number" name="Ua1" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ub1:
    <input type="number" name="Ub1" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Uc1:
    <input type="number" name="Uc1" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ua2 Ub2 Uc2 ===== */}
  <div className="form-group"><label>Ua2:
    <input type="number" name="Ua2" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ub2:
    <input type="number" name="Ub2" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Uc2:
    <input type="number" name="Uc2" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ua3 Ub3 Uc3 ===== */}
  <div className="form-group"><label>Ua3:
    <input type="number" name="Ua3" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ub3:
    <input type="number" name="Ub3" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Uc3:
    <input type="number" name="Uc3" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ia1 Ib1 Ic1 ===== */}
  <div className="form-group"><label>Ia1:
    <input type="number" name="Ia1" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ib1:
    <input type="number" name="Ib1" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ic1:
    <input type="number" name="Ic1" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ia2 Ib2 Ic2 ===== */}
  <div className="form-group"><label>Ia2:
    <input type="number" name="Ia2" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ib2:
    <input type="number" name="Ib2" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ic2:
    <input type="number" name="Ic2" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ia3 Ib3 Ic3 ===== */}
  <div className="form-group"><label>Ia3:
    <input type="number" name="Ia3" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ib3:
    <input type="number" name="Ib3" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ic3:
    <input type="number" name="Ic3" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ia4 Ib4 Ic4 ===== */}
  <div className="form-group"><label>Ia4:
    <input type="number" name="Ia4" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ib4:
    <input type="number" name="Ib4" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ic4:
    <input type="number" name="Ic4" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Ia5 Ib5 Ic5 ===== */}
  <div className="form-group"><label>Ia5:
    <input type="number" name="Ia5" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ib5:
    <input type="number" name="Ib5" step="0.001" onChange={handleChange} required />
  </label></div>

  <div className="form-group"><label>Ic5:
    <input type="number" name="Ic5" step="0.001" onChange={handleChange} required />
  </label></div>

  {/* ===== Line ===== */}
  <div className="form-group"><label>Line:
    <select name="line" onChange={handleChange} required>
      <option value="">Select Line</option>
      <option value="Line1">Line1</option>
      <option value="Line2">Line2</option>
      <option value="Line3">Line3</option>
      <option value="None">None</option>
    </select>
  </label></div>

  {/* ===== Position ===== */}
  <div className="form-group"><label>Position:
    <input type="number" name="position" step="0.1" onChange={handleChange} required />
  </label></div>

  <button type="submit">Predict Fault</button>

</form>

      </div>
    </div>
  );
}

export default App;
