import React from 'react';

const InputField = ({ icon: Icon, value, onChange, placeholder, type = "text", error, maxLength }) => (
  <div className="space-y-1">
    <div className={`relative flex items-center bg-gray-50 border-2 rounded-xl transition-colors duration-200 ${error ? 'border-rose-300 bg-rose-50' : 'border-gray-100 focus-within:border-indigo-500 focus-within:bg-white'}`}>
      <div className="pl-4 text-gray-400">
        <Icon size={20} />
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full bg-transparent px-4 py-3.5 text-gray-800 placeholder-gray-400 focus:outline-none font-medium"
      />
    </div>
    {error && <p className="text-xs text-rose-500 pl-1">{error}</p>}
  </div>
);

export default InputField;