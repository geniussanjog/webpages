
import Link from 'next/link';

async function getDepartmentData() {
  const res = await fetch('http://localhost:5000/api/public/department', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function DepartmentPage() {
  const data = await getDepartmentData();
  console.log(data);

  const totalPublications = data.reduce((acc, faculty) => acc + faculty.publication_count, 0);
  const totalProjects = data.reduce((acc, faculty) => acc + faculty.project_count, 0);
  const totalConferences = data.reduce((acc, faculty) => acc + faculty.conference_count, 0);
  const totalWorkshops = data.reduce((acc, faculty) => acc + faculty.workshop_count, 0);

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Chemistry Department</h1>

        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Department Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-blue-100 rounded-lg">
              <p className="text-3xl font-bold text-blue-600">{totalPublications}</p>
              <p className="text-gray-600">Total Publications</p>
            </div>
            <div className="p-4 bg-indigo-100 rounded-lg">
              <p className="text-3xl font-bold text-indigo-600">{totalProjects}</p>
              <p className="text-gray-600">Total Projects</p>
            </div>
            <div className="p-4 bg-purple-100 rounded-lg">
              <p className="text-3xl font-bold text-purple-600">{totalConferences}</p>
              <p className="text-gray-600">Total Conferences</p>
            </div>
            <div className="p-4 bg-pink-100 rounded-lg">
              <p className="text-3xl font-bold text-pink-600">{totalWorkshops}</p>
              <p className="text-gray-600">Total Workshops</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((faculty) => (
            <div key={faculty.id} className="bg-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <img
                  src={`https://i.pravatar.cc/100?u=${faculty.id}`}
                  alt={faculty.name}
                  className="w-20 h-20 rounded-full mr-4 border-4 border-gray-200"
                />
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{faculty.name}</h2>
                  <p className="text-gray-600">{faculty.department}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center mb-4">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{faculty.publication_count}</p>
                  <p className="text-gray-500">Publications</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-indigo-600">{faculty.project_count}</p>
                  <p className="text-gray-500">Projects</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600">{faculty.conference_count}</p>
                  <p className="text-gray-500">Conferences</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-pink-600">{faculty.workshop_count}</p>
                  <p className="text-gray-500">Workshops</p>
                </div>
              </div>
              <Link href={`/faculty/${faculty.id}`} className="text-blue-500 hover:underline text-center block">
                View Profile
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
