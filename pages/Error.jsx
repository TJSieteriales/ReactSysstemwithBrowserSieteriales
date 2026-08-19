import { useRouteError, Link } from "react-router-dom";

function Error() {
  const error = useRouteError();

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h1>Error 404</h1>
      <p className="text-muted">
        {error?.statusText || error?.message || "Page not found."}
      </p>
      <Link to="/Home" className="btn btn-primary mt-2">
        Back to Home
      </Link>
    </div>
  );
}

export default Error;