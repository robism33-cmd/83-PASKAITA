import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function UserPage() {
  const { id } = useParams();
  const { data: user, isLoading, error } = useFetch(`users/${id}`);

  return (
    <div className="page">
      <Link to="/">Back to Home</Link>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {user && (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Username: {user.username}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
        </div>
      )}
    </div>
  );
}

export default UserPage;
