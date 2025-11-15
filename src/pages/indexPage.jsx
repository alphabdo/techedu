import React from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/navBar';
import Footer from '../components/Footer';

function IndexPage() {
  return (
    <>
      <NavBar />
      <section>
        <div>
          <h2 className="logo">Techedu</h2>
          <p>
            TechEdu Learning Center est un centre de formation innovant, spécialisé dans l'initiation au développement web.
            Nous accompagnons les passionnés et les futurs professionnels vers la maîtrise des technologies du web, avec des cours adaptés à tous les niveaux.
          </p>
          <Link to="/quizz"><button>Commencer le Quizz</button></Link>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default IndexPage;