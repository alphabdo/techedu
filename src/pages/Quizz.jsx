import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import questions from '../data/question';
import NavBar from '../components/navBar';
import Footer from '../components/Footer';

export default function Quizz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (option) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(option);

    const isCorrect = option === questions[currentQuestion].answer;
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        navigate('/result', { 
          state: { 
            score: isCorrect ? score + 1 : score, 
            total: questions.length 
          } 
        });
      }
    }, 700); 
  };

  const question = questions[currentQuestion];

  return (
    <>
      <NavBar />
      <section>
        <div>
          <h2>Quiz de Développement Web</h2>
          <p>Testez vos connaissances en développement web avec ce quiz interactif</p>
          <p>Question {currentQuestion + 1} sur {questions.length}</p>
          <h3>{question.question}</h3>
          <ul>
            {question.options.map(option => {
              const isCorrect = option === question.answer;
              const isSelected = option === selectedAnswer;
              let className = '';

              if (isAnswered && isSelected) {
                className = isCorrect ? 'correct-answer' : 'incorrect-answer';
              } else if (isAnswered && isCorrect) {
                className = 'correct-answer';
              }

              return (
                <li key={option}>
                  <button 
                    onClick={() => handleAnswer(option)} 
                    className={className}
                    disabled={isAnswered}
                  >
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
}