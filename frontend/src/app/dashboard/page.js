
'use client';

import withAuth from '@/components/withAuth';
import Publications from '@/components/Publications';
import Projects from '@/components/Projects';
import Conferences from '@/components/Conferences';
import Workshops from '@/components/Workshops';

function Dashboard() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Faculty Dashboard</h1>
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
