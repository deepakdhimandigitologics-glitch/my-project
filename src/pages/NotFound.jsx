import { Link } from "react-router";

export default function NotFound() {
  return (
    <div>
      <h1>😵 404: Page nahi mila</h1>
      <Link to="/">← Home pe jao</Link>
    </div>
  );
}