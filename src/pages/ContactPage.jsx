import useFetch from "../hooks/useFetch";

function ContactPage() {
  const { data: users, isLoading, error } = useFetch("users");

  return (
    <div className="page">
      <h1>Contact Page</h1>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {users &&
        users.map((user) => (
          <div key={user.id} style={{ marginBottom: "20px" }}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Company: {user.company.name}</p>
          </div>
        ))}
    </div>
  );
}

export default ContactPage;
