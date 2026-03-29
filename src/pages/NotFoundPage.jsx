import { Link } from "react-router-dom";
function NotFoundPage() {
  return (
    <div className="page">
      <h1>404 - Puslapis nerastas</h1>
      <p>Deja, puslapis, kurį bandote pasiekti, neegzistuoja.</p>
      <Link to="/">Grįžti į pagrindinį puslapį</Link>
    </div>
  );
}
export default NotFoundPage;
