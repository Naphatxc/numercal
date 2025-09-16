import { useState } from "react";
import { parse } from "mathjs";
import "./input.css";

function App() {
  const [xr, setXr] = useState("");
  const [xl, setXl] = useState("");
  const [fx, setFx] = useState("");
  const [result, setResult] = useState(null);

  const Bisection = () => {
    let xlValue = parseFloat(xl);
    let xrValue = parseFloat(xr);

    if (isNaN(xlValue) || isNaN(xrValue)) {
      alert("Please input number");
      return;
    }

    let expr;
    try {
      expr = parse(fx);
    } catch (err) {
      alert("Wrong equation");
      return;
    }
    const f = (x) => expr.evaluate({ x });
    let xm = (xlValue + xrValue) / 2;
    let fxm = f(xm);
    let xmold;
    let epsilon;

    do {
      if (fxm * f(xrValue) > 0) {
        xrValue = xm;
      } else {
        xlValue = xm;
      }

      xmold = xm;
      xm = (xlValue + xrValue) / 2;
      fxm = f(xm);
      epsilon = Math.abs((xm - xmold) / xm) * 100;
    } while (epsilon >= 0.000001);

    console.log("Root ≈", xm);
    setResult(xm);
  };

  return (
    <div className="App">
      <h1>Bisection Method</h1>

      <input
        type="text"
        value={fx}
        onChange={(e) => setFx(e.target.value)}
        placeholder="Enter Equation"
      />

      <input
        type="text"
        value={xl}
        onChange={(e) => setXl(e.target.value)}
        placeholder="Enter XL"
      />

      <input
        type="text"
        value={xr}
        onChange={(e) => setXr(e.target.value)}
        placeholder="Enter XR"
      />

      <button onClick={Bisection}>Calculate</button>

      {result !== null && <h2>Result: {result}</h2>}
    </div>
  );
}

export default App;
