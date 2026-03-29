import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function HomePage() {
  const { data: posts, isLoading, error } = useFetch("posts");

  return (
    <div className="page">
      <h1>Sveiki atvykę į mano puslapį!</h1>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {posts &&
        posts.map((post) => (
          <div key={post.id}>
            <p>Post ID: {post.id}</p>
            <h3>Post title: {post.title}</h3>
            <p>Post body: {post.body}</p>
            <Link to={`/post/${post.id}`}>Skaityti daugiau</Link>
          </div>
        ))}
    </div>
  );
}

export default HomePage;
