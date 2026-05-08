import * as React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, GraduationCap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AttendancePage } from './components/AttendancePage';
import { ContentPage } from './components/ContentPage';

const data = [
  { name: 'Seg', presenca: 140 },
  { name: 'Ter', presenca: 145 },
  { name: 'Qua', presenca: 138 },
  { name: 'Qui', presenca: 148 },
  { name: 'Sex', presenca: 142 },
];

const Sidebar = () => (
  <nav className="w-64 bg-slate-900 text-white p-6 h-screen">
    <h1 className="text-2xl font-bold mb-10 flex items-center gap-2">
      <GraduationCap /> SMVM Escola
    </h1>
    <ul className="space-y-4">
      <li><Link to="/" className="flex items-center gap-2 p-2 hover:bg-slate-700 rounded"><LayoutDashboard size={20}/> Dashboard</Link></li>
      <li><Link to="/attendance" className="flex items-center gap-2 p-2 hover:bg-slate-700 rounded"><Users size={20}/> Presença</Link></li>
      <li><Link to="/content" className="flex items-center gap-2 p-2 hover:bg-slate-700 rounded"><BookOpen size={20}/> Conteúdo</Link></li>
    </ul>
  </nav>
);

const Dashboard = () => (
  <div>
    <h1 className="text-3xl font-bold mb-6">Dashboard Geral</h1>
    <div className="grid grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Alunos Presentes Hoje</h2>
        <p className="text-3xl font-bold text-slate-800">145</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Pendências de Conteúdo</h2>
        <p className="text-3xl font-bold text-slate-800">12</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Alertas de Faltas</h2>
        <p className="text-3xl font-bold text-red-600">3</p>
      </div>
    </div>
    <div className="bg-white p-6 rounded-lg shadow h-80">
      <h2 className="text-lg font-semibold mb-4">Tendência de Presença (Esta Semana)</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="presenca" stroke="#3b82f6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="flex bg-slate-50 min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/content" element={<ContentPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
