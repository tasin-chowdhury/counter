import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);
  let increase = () => {
    setCounter(counter + 1);
  };
  let decrease = () => {
    if (counter === 0) {
      return 0;
    } else {
      setCounter(counter - 1);
    }
  };
  let reload = () => {
    setCounter(0);
  };

  return (
    <div className="App d-flex justify-content-center align-items-center vh-100">
      <div class="card text-center p-3 border" style={{ width: "fit-content" }}>
        <div class="card-header">
          <h1>Countify</h1>
        </div>
        <div class="card-body">
          <h5 class="card-title">
            Countify – Your smart, simple way to keep track of anything.
          </h5>
          <h1 class="card-text text-center m-5">{counter}</h1>
          <button
            onClick={increase}
            class="btn btn-dark m-1 p-3 text-center shadow "
            style={{ width: "80px" }}
          >
            +
          </button>
          <button
            onClick={decrease}
            class="btn btn-dark m-1 p-3 text-center shadow "
            style={{ width: "80px" }}
          >
            -
          </button>
          <br />
          <button
            onClick={reload}
            class="btn btn-outline-secondary m-1 p-3 text-center shadow "
            style={{ width: "160px" }}
          >
            &#x21bb;
          </button>
        </div>

        <div class="card-footer text-body-secondary">
          Happy Counting &#128522;
        </div>
      </div>
    </div>
  );
}

export default App;
