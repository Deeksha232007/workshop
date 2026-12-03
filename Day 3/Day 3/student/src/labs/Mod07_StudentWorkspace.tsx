
import React from 'react';

export const Mod07_StudentWorkspace: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      {/* Outer Card */}
      <div className="w-full max-w-2xl p-6 rounded-2xl bg-slate-900 text-white shadow-xl">

        {/* Header Row */}
        <div className="flex items-center justify-between mb-4">

          <div>
            <h2 className="text-2xl font-extrabold">
              Student Pro Plan
            </h2>

            <p className="text-slate-400 text-sm mt-1">
              Upgrade your learning experience
            </p>
          </div>

          {/* Badge */}
          <span className="rounded-full px-3 py-1 bg-blue-600 text-xs font-bold">
            POPULAR
          </span>

        </div>

        {/* Price */}
        <div className="mb-5">
          <span className="text-4xl font-extrabold">₹499</span>
          <span className="text-slate-400 text-sm"> / month</span>
        </div>

        {/* Three Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">

          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-2xl mb-2">📚</div>
            <h3 className="font-bold">Study Materials</h3>
            <p className="text-xs text-slate-400 mt-1">
              Unlimited learning resources
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-2xl mb-2">💻</div>
            <h3 className="font-bold">Coding Practice</h3>
            <p className="text-xs text-slate-400 mt-1">
              Practice DSA and programming
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-bold">Placement Prep</h3>
            <p className="text-xs text-slate-400 mt-1">
              Interview preparation support
            </p>
          </div>

        </div>

        {/* Full-width Button */}
        <button
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
          onClick={() => alert('Welcome to Student Pro!')}
        >
          Get Started →
        </button>

        <p className="text-center text-xs text-slate-500 mt-4">
          Learn more. Practice more. Achieve more.
        </p>

      </div>
    </div>
  );
};

