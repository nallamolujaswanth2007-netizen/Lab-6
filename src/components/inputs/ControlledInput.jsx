import React, { useState } from 'react';

const ControlledInput = () => {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl shadow-lg p-6 max-w-md mx-auto border border-emerald-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Controlled Input</h3>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
      />
      <p className="mt-2 text-sm text-slate-600">
        Current value: <span className="font-mono bg-emerald-100 text-emerald-800 px-2 py-1 rounded-md">{value}</span>
      </p>
      <p className="mt-1 text-xs text-slate-500">
        This input is controlled by React state. Changes are immediately reflected.
      </p>
    </div>
  );
};

export default ControlledInput;
