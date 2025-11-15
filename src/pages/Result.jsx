import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; 
import NavBar from "../components/navBar";
import Footer from "../components/Footer";

export default function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const { score, total } = location.state || { score: 0, total: 0 };

  const getMessage = () => {
    const rating = score / total;
    if (rating === 1) return 'Excellent !';
    if (rating >= 0.7) return 'Bravo !';
    if (rating >= 0.4) return 'Peut mieux faire';
    return 'Continuez à vous entraîner !';
  }

  return (
    <>
      <NavBar />
      <section>
        <div>
          <h2>Résultat du Quiz</h2>
          <p>Votre score&nbsp;: <strong>{score} bonnes réponses sur {total}</strong></p>
          <p>{getMessage()}</p>
          <button onClick={() => navigate('/quizz')}>
            Rejouer le quiz
          </button>
        </div>
      </section>
      <Footer />
    </>
  );
}