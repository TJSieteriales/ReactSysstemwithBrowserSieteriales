import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="mx-auto" style={{ maxWidth: "600px" }}>
      <h1 className="mb-3">Dashboard</h1>

      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title">Welcome</h3>
          <hr />
          <p>This is the Home page, rendered at the "/" route.</p>

          <div className="d-flex gap-2 mt-3">
            <Link to="/Profile" className="btn btn-primary">
              Go to Profile
            </Link>
            <Link to="/State" className="btn btn-outline-primary">
              Go to State Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;