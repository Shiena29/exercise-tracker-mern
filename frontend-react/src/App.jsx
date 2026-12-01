import './App.css';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RetrievePage from './pages/RetrievePage';
import CreatePage from './pages/CreatePage';
import EditPage from './pages/EditPage';

function App() {

  const [exerciseToEdit, setExerciseToEdit] = useState();

  return (
    <div className="app">
      <header>
        <h1>Exercise Tracker</h1>
        <p>Track your completed exercises.</p>
      </header>

        <Router>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/create">Create Exercise</Link>
          </nav>

          <main>
            <Routes>
              <Route path="/" element={<RetrievePage setExerciseToEdit={setExerciseToEdit} />}></Route>
              <Route path="/create" element={ <CreatePage />}></Route>
              <Route path="/edit" element={ <EditPage exerciseToEdit={exerciseToEdit} />}></Route>
            </Routes>
          </main>
        </Router>

        <footer>
          <p>&copy; 2026 Maria Shiena Garing</p>
        </footer>
    </div>
  );
}

export default App;