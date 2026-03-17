import React from 'react';

const ProfileCardTailwind = ({ name, bio }) => {
  return (
    <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-lg p-6 max-w-md mx-auto border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{name}</h2>
      <p className="text-slate-600 mb-4 leading-relaxed">{bio}</p>
      <button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
        View Profile
      </button>
    </div>
  );
};

export default ProfileCardTailwind;
