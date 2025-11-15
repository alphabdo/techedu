import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndexPage from './pages/indexPage.jsx';
import Quizz from './pages/Quizz.jsx';
import Result from './pages/Result.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/quizz" element={<Quizz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;