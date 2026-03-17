import React, { useRef } from 'react';

const UncontrolledInput = () => {
  const inputRef = useRef(null);

  const handleShowValue = () => {
    const value = inputRef.current.value;
    alert(`Current value: ${value}`);
  };

  return (
    <div className="bg-gradient-to-br from-white to-amber-50 rounded-xl shadow-lg p-6 max-w-md mx-auto border border-amber-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Uncontrolled Input</h3>
      <input
        type="text"
        ref={inputRef}
        placeholder="Type something..."
        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white mb-3"
      />
      <button
        onClick={handleShowValue}
        className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        Show Value
      </button>
      <p className="mt-2 text-xs text-slate-500">
        This input is uncontrolled. Value is accessed via ref when needed.
      </p>
    </div>
  );
};

export default UncontrolledInput;
