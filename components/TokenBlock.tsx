import React from 'react';
import { TokenData } from '../types';

interface TokenBlockProps {
  token: TokenData;
}

export const TokenBlock: React.FC<TokenBlockProps> = ({ token }) => {
  if (token.isPunctuation) {
    return (
      <div className="flex flex-col justify-end pb-6 mx-0.5">
        <span className="serif text-2xl font-bold text-gray-800 leading-none">
          {token.original}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center mx-1.5 mb-4 group relative">
        {/* Tooltip for full details on hover (optional enhancement) */}
        
        {/* IPA - Top Layer */}
        <div className="h-5 flex items-end">
             <span className="text-xs font-mono text-gray-500 opacity-80 select-none">
                {token.ipa && `[${token.ipa}]`}
            </span>
        </div>

        {/* Original Word - Middle Layer */}
        <div className="my-0.5">
             <span className="serif text-2xl font-bold text-gray-900 tracking-tight">
                {token.original}
            </span>
        </div>

        {/* Meaning - Bottom Layer */}
        <div className="h-5 flex items-start">
            <span className="text-xs text-blue-600 font-medium select-none whitespace-nowrap">
                {token.meaning}
            </span>
        </div>
    </div>
  );
};