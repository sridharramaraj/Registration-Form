import React, { useReducer, useState } from "react";
import "./App.css";

const initialState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  country: "",
  zip: "",
  dob: "",
  gender: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !state.name ||
      !state.email ||
      !state.phone ||
      !state.address ||
      !state.city ||
      !state.state ||
      !state.country ||
      !state.zip ||
      !state.dob ||
      !state.gender
    ) {
      setError("⚠️ Please fill all the required fields!");
      return;
    }

    setError("");
    alert("✅ Form Submitted Successfully!");

    // reset after submit
    dispatch({ type: "RESET" });
  };

  return (
    <div className="main">
      <div className="card">
        {/* LEFT */}
        <div className="left">
          <h2>New Moderator Registration</h2>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <div className="row">
              <input name="name" value={state.name} placeholder="Full Name" onChange={handleChange} />
              <input name="email" value={state.email} placeholder="Email" onChange={handleChange} />
            </div>

            <div className="row">
              <input name="phone" value={state.phone} placeholder="Phone" onChange={handleChange} />
              <input name="city" value={state.city} placeholder="City" onChange={handleChange} />
            </div>

            <div className="row">
              <input name="state" value={state.state} placeholder="State" onChange={handleChange} />
              <input name="country" value={state.country} placeholder="Country" onChange={handleChange} />
            </div>

            <div className="row">
              <input name="zip" value={state.zip} placeholder="Zip Code" onChange={handleChange} />
              <input type="date" name="dob" value={state.dob} onChange={handleChange} />
            </div>

            <div className="row">
              <select name="gender" value={state.gender} onChange={handleChange}>
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

              <input name="address" value={state.address} placeholder="Address" onChange={handleChange} />
            </div>

            <div className="buttons">
              <button type="submit" className="submit">Submit</button>

              <button
                type="button"
                className="reset"
                onClick={() => {
                  dispatch({ type: "RESET" });
                  setError("");
                }}
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT */}
        <div className="right">
          <img src="/3d.png" alt="3D Design" className="image3d" />
          <h3>Sridhar Design</h3>
        </div>
      </div>
    </div>
  );
}
