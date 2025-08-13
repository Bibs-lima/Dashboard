import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ComodoDetalhado from './pages/ComodoDetalhado';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <div className="p-4">
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/comodo/:id" element={<ComodoDetalhado />} />
      </Routes>
    </div>
  );
}
