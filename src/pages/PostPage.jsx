import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function PostPage() {
  const { id } = useParams();
  const { data: post, isLoading, error } = useFetch(`posts/${id}`);

  return (
    <div className="page">
      <Link to="/">Eiti atgal</Link>
      <h1>Post Page</h1>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {post && (
        <>
          <p>Post ID: {post.id}</p>
          <h3>Post title: {post.title}</h3>
          <p>Post body: {post.body}</p>
          <Link to={`/user/${post.userId}`}>Rodyti autorių</Link>
        </>
      )}
    </div>
  );
}

export default PostPage;
