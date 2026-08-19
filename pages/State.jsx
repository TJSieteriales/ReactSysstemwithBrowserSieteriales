import { useState } from "react";
import { Link } from "react-router-dom";

function State() {
  const [count, setCount] = useState(0);

  return (
    <div className="mx-auto" style={{ maxWidth: "600px" }}>
      <h1 className="mb-3">State Demo</h1>

      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title">Count: {count}</h3>
          <hr />

          <div className="d-flex gap-2">
            <button
              className="btn btn-primary"
              onClick={() => setCount(count + 1)}
            >
              Increment
            </button>
            <button
              className="btn btn-outline-danger"
              onClick={() => setCount(0)}
            >
              Reset
            </button>
          </div>

          <Link to="/" className="btn btn-secondary mt-3">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default State;