import { Link } from "react-router-dom";

function Profile() {
  const student = {
    id: "2404255",
    name: "Taironne James F. Sieteriales",
    course: "BSCS 3CS-C",
    subject: "CCS112: Applications Development and Emerging Technologies",
  };

  return (
    <div className="mx-auto" style={{ maxWidth: "600px" }}>
      <h1 className="mb-3">Profile</h1>

      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title">Student Information</h3>
          <hr />
          <p>
            <strong>Student No:</strong> {student.id}
          </p>
          <p>
            <strong>Name:</strong> {student.name}
          </p>
          <p>
            <strong>Course/Section:</strong> {student.course}
          </p>
          <p>
            <strong>Subject:</strong> {student.subject}
          </p>

          <Link to="/" className="btn btn-secondary mt-2">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;