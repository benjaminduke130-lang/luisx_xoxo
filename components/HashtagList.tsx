
import React from 'react';

interface HashtagListProps {
  hashtags: string[];
}

export const HashtagList: React.FC<HashtagListProps> = ({ hashtags }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {hashtags.map((tag, index) => (
        <span key={index} className="bg-purple-600/20 text-purple-300 text-sm font-medium px-3 py-1.5 rounded-full">
          {tag}
        </span>
      ))}
    </div>
  );
};
