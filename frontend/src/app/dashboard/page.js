
'use client';

import { useContext } from 'react';
import withAuth from '@/components/withAuth';
import { AuthContext } from '@/context/AuthContext';
import Publications from '@/components/Publications';
import Projects from '@/components/Projects';
import Conferences from '@/components/Conferences';
import Workshops from '@/components/Workshops';

function Dashboard() {
  const { user } = useContext(AuthContext);
  console.log(user);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Faculty Dashboard</h1>

      {user && (
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <div className="flex items-center">
            <img
              src={`https://i.pravatar.cc/100?u=${user.id}`}
              alt={user.name}
              className="w-24 h-24 rounded-full mr-8 border-4 border-gray-200"
            />
            <div className="flex-grow">
              <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-xl text-gray-600">{user.department}</p>
              <p className="text-gray-500 mt-1">{user.email}</p>
            </div>
            <div className="grid grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-blue-100 rounded-lg">
                <p className="text-gray-600">Publications</p>
                <p className="text-4xl font-bold text-blue-600">{user.publication_count}</p>
              </div>
              <div className="p-4 bg-indigo-100 rounded-lg">
                <p className="text-gray-600">Projects</p>
                <p className="text-4xl font-bold text-indigo-600">{user.project_count}</p>
              </div>
              <div className="p-4 bg-purple-100 rounded-lg">
                <p className="text-gray-600">Conferences</p>
                <p className="text-4xl font-bold text-purple-600">{user.conference_count}</p>
              </div>
              <div className="p-4 bg-pink-100 rounded-lg">
                <p className="text-gray-600">Workshops</p>
                <p className="text-4xl font-bold text-pink-600">{user.workshop_count}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Publications />
        <Projects />
        <Conferences />
        <Workshops />
      </div>
    </div>
  );
}

export default withAuth(Dashboard);
