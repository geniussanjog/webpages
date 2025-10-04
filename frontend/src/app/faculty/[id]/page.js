
'use client';

import { useState, useEffect, use } from 'react';
import { motion } from 'framer-motion';

async function getFacultyData(id) {
  const res = await fetch(`http://localhost:5000/api/public/faculty/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default function FacultyPage({ params }) {
  const { id } = params;
  const [faculty, setFaculty] = useState(null);
  const [openTab, setOpenTab] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFacultyData(id);
      setFaculty(data);
    };
    fetchData();
  }, [id]);

  if (!faculty) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <div className="container mx-auto p-4 md:p-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div className="md:col-span-1 space-y-8" variants={cardVariants}>
            <div className="bg-white p-6 rounded-2xl shadow-xl text-center">
              <img
                src={`https://i.pravatar.cc/150?u=${faculty.id}`}
                alt={faculty.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-400 shadow-lg"
              />
              <h1 className="text-3xl font-bold text-gray-900">{faculty.name}</h1>
              <p className="text-xl text-blue-700 font-semibold">{faculty.department}</p>
              <p className="text-gray-600 mt-2">{faculty.email}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl text-center">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Statistics</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">{faculty.publications.length}</p>
                  <p className="text-gray-600">Publications</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-indigo-600">{faculty.projects.length}</p>
                  <p className="text-gray-600">Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-600">{faculty.conferences.length}</p>
                  <p className="text-gray-600">Conferences</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-pink-600">{faculty.workshops.length}</p>
                  <p className="text-gray-600">Workshops</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div className="md:col-span-2" variants={cardVariants}>
            <div className="bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex border-b-2 border-gray-200">
                <button onClick={() => setOpenTab(1)} className={`px-4 py-2 text-lg font-semibold ${openTab === 1 ? 'text-blue-600 border-b-4 border-blue-600' : 'text-gray-500'}`}>Publications</button>
                <button onClick={() => setOpenTab(2)} className={`px-4 py-2 text-lg font-semibold ${openTab === 2 ? 'text-indigo-600 border-b-4 border-indigo-600' : 'text-gray-500'}`}>Projects</button>
                <button onClick={() => setOpenTab(3)} className={`px-4 py-2 text-lg font-semibold ${openTab === 3 ? 'text-purple-600 border-b-4 border-purple-600' : 'text-gray-500'}`}>Conferences</button>
                <button onClick={() => setOpenTab(4)} className={`px-4 py-2 text-lg font-semibold ${openTab === 4 ? 'text-pink-600 border-b-4 border-pink-600' : 'text-gray-500'}`}>Workshops</button>
              </div>
              <div className="mt-6">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={openTab === 1 ? 'block' : 'hidden'}>
                  {faculty.publications.length > 0 ? (
                    <ul className="space-y-4">
                      {faculty.publications.map((pub, index) => (
                        <li key={index} className="p-4 bg-blue-50 rounded-lg shadow-sm">
                          <h3 className="font-semibold text-blue-900">{pub.title}</h3>
                          <p className="text-gray-700">{pub.publication_journal_name}, {pub.publication_publication_year}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No publications found.</p>
                  )}
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={openTab === 2 ? 'block' : 'hidden'}>
                  {faculty.projects.length > 0 ? (
                    <ul className="space-y-4">
                      {faculty.projects.map((proj, index) => (
                        <li key={index} className="p-4 bg-indigo-50 rounded-lg shadow-sm">
                          <h3 className="font-semibold text-indigo-900">{proj.title}</h3>
                          <p className="text-gray-700">{proj.project_funding_agency} - ${proj.amount}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No projects found.</p>
                  )}
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={openTab === 3 ? 'block' : 'hidden'}>
                  {faculty.conferences.length > 0 ? (
                    <ul className="space-y-4">
                      {faculty.conferences.map((conf, index) => (
                        <li key={index} className="p-4 bg-purple-50 rounded-lg shadow-sm">
                          <h3 className="font-semibold text-purple-900">{conf.name}</h3>
                          <p className="text-gray-700">{conf.paper} - {conf.location}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No conferences found.</p>
                  )}
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={openTab === 4 ? 'block' : 'hidden'}>
                  {faculty.workshops.length > 0 ? (
                    <ul className="space-y-4">
                      {faculty.workshops.map((shop, index) => (
                        <li key={index} className="p-4 bg-pink-50 rounded-lg shadow-sm">
                          <h3 className="font-semibold text-pink-900">{shop.title}</h3>
                          <p className="text-gray-700">{shop.role} by {shop.organizer}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No workshops found.</p>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
