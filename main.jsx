import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

function Parent() {
  return (
    <div>
      <h1>Student Information</h1>

      <Child
        name="Anu"
        age={20}
        city="Coimbatore"
      />

      <Child
        name="Priya"
        age={21}
        city="Chennai"
      />

      <Child
        name="Divya"
        age={19}
        city="Madurai"
      />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Parent />
  </StrictMode>
)