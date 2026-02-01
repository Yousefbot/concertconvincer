
import React from 'react';

interface SlideFrameProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  isActive: boolean;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({ title, icon, children, isActive }) => {
  if (!isActive) return null;

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex flex-col items-center justify-center min-h-[500px] w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 p-8 md:p-12">
      <div className="text-6xl mb-6">{icon}</div>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
        {title}
      </h2>
      <div className="w-full text-lg text-gray-700 leading-relaxed">
        {children}
      </div>
    </div>
  );
};
