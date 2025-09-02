
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { KeywordInput } from './components/KeywordInput';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { PostCard } from './components/PostCard';
import { HashtagList } from './components/HashtagList';
import { generateSocialMediaPosts } from './services/geminiService';
import type { GeneratedContent } from './types';

const App: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!keyword.trim()) {
      setError('Por favor, introduce una palabra clave.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const content = await generateSocialMediaPosts(keyword);
      setGeneratedContent(content);
    } catch (err) {
      console.error(err);
      setError('Hubo un error al generar el contenido. Por favor, inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, [keyword]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <main>
          <KeywordInput
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />

          {isLoading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          
          {generatedContent && (
            <div className="mt-12 animate-fade-in">
              <h2 className="text-2xl font-bold text-cyan-400 mb-6">Opciones de Publicación</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedContent.posts.map((post, index) => (
                  <PostCard key={index} text={post.text} index={index + 1} />
                ))}
              </div>
              
              <div className="mt-10">
                <h3 className="text-xl font-semibold text-cyan-400 mb-4">Hashtags Sugeridos</h3>
                <HashtagList hashtags={generatedContent.hashtags} />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
