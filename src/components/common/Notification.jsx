import React, { useEffect } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const Notification = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-emerald-500' : 'bg-rose-500';
  const icon = type === 'success' ? <CheckCircle2 size={20} /> : <XCircle size={20} />;

  return (
    <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl text-white font-medium transition-all duration-300 animate-in fade-in slide-in-from-top-4 ${bgColor} max-w-[90vw] md:max-w-md`}>
      <span className="shrink-0">{icon}</span>
      <p className="text-sm md:text-base">{message}</p>
      <button onClick={onClose} className="ml-auto opacity-70 hover:opacity-100 transition-opacity">
        <XCircle size={16} />
      </button>
    </div>
  );
};

export default Notification;