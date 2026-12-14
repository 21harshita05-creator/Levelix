import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="notfound-page">

      <nav className="notfound-nav">
        <h2>Levelix<span>.</span></h2>
        <Link to="/help">Home</Link>
      </nav>

      <div className="notfound-card">

        <p>OOPS! SOMETHING WENT WRONG</p>

        <h1>404</h1>

        <h2>Page Not Found!</h2>

        <p>
          Looks like this page has taken a little break.
          Let's get you back to learning!
        </p>

        <Link to="/help" className="notfound-button">
          Back to Home
        </Link>

      </div>

      <footer>
        Learn. Practise. Build. Achieve.
      </footer>

    </div>
  );
}

export default NotFound;