
'use client';

import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '@/context/AuthContext';

export default function Workshops() {
  const [workshops, setWorkshops] = useState([]);
  const [title, setTitle] = useState('');
  const [role, setRole] = useState('Attended');
  const [organizer, setOrganizer] = useState('');
  const [location, setLocation] = useState('');
  const [workshop_date, setWorkshopDate] = useState('');
  const { user } = useContext(AuthContext);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (user) {
      fetchWorkshops();
    }
  }, [user]);

  const fetchWorkshops = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:5000/api/workshops', {
      headers: { 'x-auth-token': token },
    });
    setWorkshops(res.data);
  };

  const addWorkshop = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await axios.post(
      'http://localhost:5000/api/workshops',
      { title, role, organizer, location, workshop_date },
      { headers: { 'x-auth-token': token } }
    );
    fetchWorkshops();
    setTitle('');
    setRole('Attended');
    setOrganizer('');
    setLocation('');
    setWorkshopDate('');
    setShowForm(false);
  };

  const deleteWorkshop = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/workshops/${id}`, {
      headers: { 'x-auth-token': token },
    });
    fetchWorkshops();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-pink-800">Workshops</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full shadow-md">
          {showForm ? 'Close' : 'Add'}
        </button>
      </div>
      {showForm && (
        <form onSubmit={addWorkshop} className="mb-4 p-4 bg-pink-50 rounded-lg">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border border-pink-200 rounded mb-2"
            />
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-2 border border-pink-200 rounded mb-2">
              <option value="Attended">Attended</option>
              <option value="Organized">Organized</option>
              <option value="Conducted">Conducted</option>
            </select>
            <input
                type="text"
                placeholder="Organizer"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                className="w-full p-2 border border-pink-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-2 border border-pink-200 rounded mb-2"
            />
            <input
                type="date"
                placeholder="Workshop Date"
                value={workshop_date}
                onChange={(e) => setWorkshopDate(e.target.value)}
                className="w-full p-2 border border-pink-200 rounded mb-2"
            />
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow-md">
                Submit
            </button>
        </form>
      )}
      <ul className="space-y-4">
        {workshops.map((shop) => (
          <li key={shop.id} className="p-4 bg-gray-50 rounded-lg flex justify-between items-center">
            <div>
                <h3 className="font-semibold text-gray-800">{shop.title}</h3>
                <p className="text-gray-600">{shop.role} by {shop.organizer}</p>
            </div>
            <div className="flex space-x-2">
                <button onClick={() => deleteWorkshop(shop.id)} className="text-red-500 hover:text-red-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
