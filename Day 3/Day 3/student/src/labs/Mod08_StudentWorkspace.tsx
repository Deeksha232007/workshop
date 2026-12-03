
import React, { useState } from 'react';

type Device = 'phone' | 'tablet' | 'laptop';

interface Course {
  id: number;
  title: string;
  category: string;
  icon: string;
  description: string;
  color: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: 'React Development',
    category: 'Frontend',
    icon: '⚛️',
    description: 'Learn components, hooks and state management.',
    color: 'bg-blue-100'
  },
  {
    id: 2,
    title: 'Data Structures',
    category: 'Programming',
    icon: '💻',
    description: 'Master arrays, trees, graphs and algorithms.',
    color: 'bg-purple-100'
  },
  {
    id: 3,
    title: 'UI/UX Design',
    category: 'Design',
    icon: '🎨',
    description: 'Create beautiful and user-friendly interfaces.',
    color: 'bg-pink-100'
  },
  {
    id: 4,
    title: 'Artificial Intelligence',
    category: 'Technology',
    icon: '🤖',
    description: 'Explore machine learning and AI concepts.',
    color: 'bg-green-100'
  }
];

export const Mod08_StudentWorkspace: React.FC = () => {

  // 1. Device state
  const [device, setDevice] = useState<Device>('phone');

  // 2. Change grid columns based on selected device
  const gridColumns =
    device === 'phone'
      ? 'grid-cols-1'
      : device === 'tablet'
        ? 'grid-cols-2'
        : 'grid-cols-3';

  // 3. Change container width
  const containerWidth =
    device === 'phone'
      ? 'max-w-[340px]'
      : device === 'tablet'
        ? 'max-w-[620px]'
        : 'max-w-full';

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900">
            🎓 Course Gallery
          </h1>

          <p className="text-slate-500 mt-2">
            Preview your gallery on different devices
          </p>
        </div>

        {/* 4. Device buttons */}
        <div className="flex justify-center gap-3 mb-6 flex-wrap">

          <button
            onClick={() => setDevice('phone')}
            className={`px-5 py-2 rounded-lg font-bold transition ${device === 'phone'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-blue-100'
              }`}
          >
            📱 Phone
          </button>

          <button
            onClick={() => setDevice('tablet')}
            className={`px-5 py-2 rounded-lg font-bold transition ${device === 'tablet'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-blue-100'
              }`}
          >
            📲 Tablet
          </button>

          <button
            onClick={() => setDevice('laptop')}
            className={`px-5 py-2 rounded-lg font-bold transition ${device === 'laptop'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-blue-100'
              }`}
          >
            💻 Laptop
          </button>

        </div>

        {/* Selected device information */}
        <p className="text-center text-sm text-slate-500 mb-4">
          Current Preview: <strong className="capitalize">{device}</strong>
        </p>

        {/* 5. Responsive gallery */}
        <div className={`mx-auto ${containerWidth} transition-all duration-300`}>

          <div className={`grid ${gridColumns} gap-4`}>

            {courses.map(course => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              >

                <div className={`${course.color} p-6 text-center`}>
                  <span className="text-5xl">{course.icon}</span>
                </div>

                <div className="p-4">

                  <span className="text-xs font-bold text-blue-600 uppercase">
                    {course.category}
                  </span>

                  <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                    {course.title}
                  </h2>

                  <p className="text-sm text-slate-500 mt-2">
                    {course.description}
                  </p>

                  {/* Hidden on phone */}
                  {device !== 'phone' && (
                    <span className="inline-block mt-3 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                      Desktop Info
                    </span>
                  )}

                  <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-bold transition">
                    Explore Course
                  </button>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};
