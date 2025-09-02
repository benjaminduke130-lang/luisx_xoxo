
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center my-8 md:my-12">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 mb-2">
        Generador de Contenido para Redes Sociales
      </h1>
      <p className="text-slate-400 text-lg">
        Crea publicaciones atractivas con el poder de la IA de Gemini.
      </p>
    </header>
  );
};
