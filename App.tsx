import React, { useState } from 'react';
import { BookOpen, Type, RefreshCw, Printer, Eraser, Sparkles } from 'lucide-react';
import { analyzeTextLayout } from './services/geminiService';
import { TokenData, ProcessingStatus } from './types';
import { TokenBlock } from './components/TokenBlock';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [tokens, setTokens] = useState<TokenData[]>([]);
  const [status, setStatus] = useState<ProcessingStatus>({ isLoading: false, error: null });

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;

    setStatus({ isLoading: true, error: null });
    try {
      const data = await analyzeTextLayout(inputText);
      setTokens(data);
    } catch (err) {
      setStatus({ 
        isLoading: false, 
        error: "Formatting failed. Please check your connection or try shorter text." 
      });
    } finally {
      setStatus(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleClear = () => {
    setInputText('');
    setTokens([]);
    setStatus({ isLoading: false, error: null });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header - No Print */}
      <header className="bg-white border-b border-gray-200 no-print sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <BookOpen className="w-6 h-6" />
            <h1 className="text-xl font-bold text-gray-900">RubyType</h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            English Layout Assistant
          </div>
        </div>
      </header>

      <main className="flex-grow bg-gray-50 p-4 sm:p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Input Section - No Print */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 no-print transition-all duration-300 focus-within:ring-2 focus-within:ring-indigo-500/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Type className="w-5 h-5 text-gray-400" />
                Input Text
              </h2>
              <div className="flex gap-2">
                <button 
                    onClick={handleClear}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                    title="Clear"
                >
                    <Eraser className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your English text here... (e.g., The quick brown fox jumps over the lazy dog.)"
              className="w-full h-32 p-4 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-0 resize-none font-serif text-lg text-gray-700 placeholder-gray-400 mb-4"
            />

            <div className="flex justify-end">
              <button
                onClick={handleAnalyze}
                disabled={status.isLoading || !inputText.trim()}
                className={`
                  flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white transition-all shadow-sm
                  ${status.isLoading || !inputText.trim() 
                    ? 'bg-indigo-300 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-md active:transform active:scale-95'}
                `}
              >
                {status.isLoading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Formatting...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Format Text
                  </>
                )}
              </button>
            </div>

            {status.error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {status.error}
              </div>
            )}
          </section>

          {/* Output Section - Printable */}
          {tokens.length > 0 && (
            <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center justify-between no-print">
                  <h2 className="text-lg font-semibold text-gray-800">Formatted Output</h2>
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    Print / PDF
                  </button>
               </div>

              <div className="print-area bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-12 min-h-[400px]">
                 <div className="flex flex-wrap items-end content-start gap-y-6">
                    {tokens.map((token, index) => (
                      <TokenBlock key={`${token.original}-${index}`} token={token} />
                    ))}
                 </div>
                 
                 {/* Footer watermark for print */}
                 <div className="hidden print:block fixed bottom-8 right-8 text-gray-400 text-sm font-serif italic">
                    Generated by RubyType
                 </div>
              </div>
            </section>
          )}
          
          {tokens.length === 0 && !status.isLoading && (
             <div className="text-center py-12 opacity-40 no-print">
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Type className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">Enter text above to generate the layout</p>
             </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;