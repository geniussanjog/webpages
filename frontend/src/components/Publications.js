
'use client';

import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '@/context/AuthContext';

export default function Publications() {
  const [publications, setPublications] = useState([]);
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [journal_name, setJournalName] = useState('');
  const [publication_year, setPublicationYear] = useState('');
  const [doi, setDoi] = useState('');
  const { user } = useContext(AuthContext);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (user) {
      fetchPublications();
    }
  }, [user]);

  const fetchPublications = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:5000/api/publications', {
      headers: { 'x-auth-token': token },
    });
    setPublications(res.data);
  };

  const addPublication = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await axios.post(
      'http://localhost:5000/api/publications',
      { title, authors, journal_name, publication_year, doi },
      { headers: { 'x-auth-token': token } }
    );
    fetchPublications();
    setTitle('');
    setAuthors('');
    setJournalName('');
    setPublicationYear('');
    setDoi('');
    setShowForm(false);
  };

  const deletePublication = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/publications/${id}`, {
      headers: { 'x-auth-token': token },
    });
    fetchPublications();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-blue-800">Publications</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-md">
          {showForm ? 'Close' : 'Add'}
        </button>
      </div>
      {showForm && (
        <form onSubmit={addPublication} className="mb-4 p-4 bg-blue-50 rounded-lg">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="Authors"
                value={authors}
                onChange={(e) => setAuthors(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="Journal Name"
                value={journal_name}
                onChange={(e) => setJournalName(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="Publication Year"
                value={publication_year}
                onChange={(e) => setPublicationYear(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded mb-2"
            />
            <input
                type="text"
                placeholder="DOI"
                value={doi}
                onChange={(e) => setDoi(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded mb-2"
            />
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow-md">
                Submit
            </button>
        </form>
      )}
      <ul className="space-y-4">
        {publications.map((pub) => (
          <li key={pub.id} className="p-4 bg-gray-50 rounded-lg flex justify-between items-center">
            <div>
                <h3 className="font-semibold text-gray-800">{pub.title}</h3>
                <p className="text-gray-600">{pub.journal_name}, {pub.publication_year}</p>
            </div>
            <div className="flex space-x-2">
                <button onClick={() => deletePublication(pub.id)} className="text-red-500 hover:text-red-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
