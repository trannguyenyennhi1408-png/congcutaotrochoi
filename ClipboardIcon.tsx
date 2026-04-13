
import React, { useState, useCallback } from 'react';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';
import { IMPROVEMENT_SUGGESTIONS } from '../constants';

interface PromptOutputProps {
  prompt: string;
}

const PromptOutput: React.FC<PromptOutputProps> = ({ prompt }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback((textToCopy: string) => {
    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, []);

  if (!prompt) {
    return null;
  }

  return (
    <div className="w-full mt-8 p-6 bg-white rounded-xl shadow-lg border border-gray-200 space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-black text-indigo-900 mb-3 flex items-center gap-2 uppercase tracking-tight">
          🚀 Câu Lệnh Tạo Trò Chơi học tập tương tác nâng cao:
        </h2>
        <div className="relative p-6 bg-indigo-50/50 rounded-2xl border-2 border-indigo-100/50 group">
          <pre className="text-gray-700 whitespace-pre-wrap font-sans text-base leading-relaxed">
            {prompt}
          </pre>
          <button
            onClick={() => handleCopy(prompt)}
            className="absolute top-4 right-4 p-3 rounded-xl bg-white hover:bg-indigo-600 hover:text-white border border-indigo-200 shadow-md focus:outline-none transition-all duration-300 group-hover:scale-110 active:scale-95"
            aria-label="Copy prompt"
            title="Sao chép"
          >
            {isCopied ? (
              <CheckIcon className="w-6 h-6 text-green-500" />
            ) : (
              <ClipboardIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100">
        <h3 className="text-sm font-black text-indigo-900 mb-4 uppercase tracking-widest flex items-center gap-2">
            💡 Gợi ý nâng cấp từ chuyên gia:
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {IMPROVEMENT_SUGGESTIONS.map((suggestion, index) => (
            <li key={index} className="p-4 bg-white border border-indigo-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <p className="font-black text-indigo-800 text-xs uppercase mb-1">{suggestion.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{suggestion.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PromptOutput;
