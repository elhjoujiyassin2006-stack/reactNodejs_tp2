import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MembersPage from './pages/MembersPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/members" replace />} />
        <Route path="/members" element={<MembersPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
