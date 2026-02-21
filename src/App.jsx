import './App.css'
import ListFilmPage from './pages/ListFilmPage.jsx'
import MovieDetailsPage from './pages/MovieDetailsPage.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
  <BrowserRouter>
    <div>
      <Routes>
        <Route path="/" element={<ListFilmPage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
      </Routes>
    </div>
  </BrowserRouter>
  );
}

export default App
