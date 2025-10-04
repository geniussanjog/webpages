

'use client';

import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '@/context/AuthContext';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState('');
  const [funding_agency, setFundingAgency] = useState('');
  const [amount, setAmount] = useState('');
  const [start_date, setStartDate] = useState('');
  const [end_date, setEndDate] = useState('');
  const [status, setStatus] = useState('Ongoing');
  const { user } = useContext(AuthContext);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProjects();
    }
  }, [user]);

  const fetchProjects = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:5000/api/projects', {
      headers: { 'x-auth-token': token },
    });
    setProjects(res.data);
  };

  const addProject = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await axios.post(
      'http://localhost:5000/api/projects',
      { title, funding_agency, amount, start_date, end_date, status },
      { headers: { 'x-auth-token': token } }
    );
    fetchProjects();
    setTitle('');
    setFundingAgency('');
    setAmount('');
    setStartDate('');
    setEndDate('');
    setStatus('Ongoing');
    setShowForm(false);
  };

  const deleteProject = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/projects/${id}`, {
      headers: { 'x-auth-token': token },
    });
    fetchProjects();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-indigo-800">Projects</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-full shadow-md">
          {showForm ? 'Close' : 'Add'}
        </button>
      </div>
      {showForm && (
        <form onSubmit={addProject} className="mb-4 p-4 bg-indigo-50 rounded-lg">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border border-indigo-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="Funding Agency"
                value={funding_agency}
                onChange={(e) => setFundingAgency(e.target.value)}
                className="w-full p-2 border border-indigo-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-2 border border-indigo-200 rounded mb-2"
            />
            <input
                type="date"
                placeholder="Start Date"
                value={start_date}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-2 border border-indigo-200 rounded mb-2"
            />
            <input
                type="date"
                placeholder="End Date"
                value={end_date}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full p-2 border border-indigo-200 rounded mb-2"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-2 border border-indigo-200 rounded mb-2">
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
            </select>
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow-md">
                Submit
            </button>
        </form>
      )}
      <ul className="space-y-4">
        {projects.map((proj) => (
          <li key={proj.id} className="p-4 bg-gray-50 rounded-lg flex justify-between items-center">
            <div>
                <h3 className="font-semibold text-gray-800">{proj.title}</h3>
                <p className="text-gray-600">{proj.funding_agency} - ${proj.amount}</p>
            </div>
            <div className="flex space-x-2">
                <button onClick={() => deleteProject(proj.id)} className="text-red-500 hover:text-red-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
