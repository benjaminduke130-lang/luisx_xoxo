
import React, { useState } from 'react';

interface PostCardProps {
  text: string;
  index: number;
}

export const PostCard: React.FC<PostCardProps> = ({ text, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 flex flex-col justify-between shadow-lg hover:shadow-cyan-500/20 transition-shadow duration-300">
      <div>
        <h4 className="font-bold text-lg mb-4 text-cyan-400">Opción {index}</h4>
        <p className="text-slate-300 whitespace-pre-wrap">{text}</p>
      </div>
      <button 
        onClick={handleCopy}
        className="mt-6 w-full bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-2 px-4 rounded-md transition duration-200 flex items-center justify-center gap-2"
      >
        {copied ? (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            ¡Copiado!
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copiar texto
          </>
        )}
      </button>
    </div>
  );
};
