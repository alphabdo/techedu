import React from 'react';
import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="nav">
      <Link to="/" className="logo">Techedu</Link>
      <div className="nav-links">
        <Link to="/quizz">Quizz</Link>
        <Link to="/result">Résultat</Link>
      </div>
    </nav>
  );
}
