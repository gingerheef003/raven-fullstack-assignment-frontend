import React, { useState, useEffect, useMemo } from 'react';
import { useDocumentStore } from '../stores/documentStore';

interface SearchResult {
  text: string;
  index: number;
  context: string;
  lineNumber: number;
}

interface SearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({ isOpen, onClose }) => {
  const { content } = useDocumentStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [selectedResult, setSelectedResult] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  // Search functionality
  const performSearch = useMemo(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    const query = searchQuery.toLowerCase();
    const lines = content.split('\n');
    const results: SearchResult[] = [];

    lines.forEach((line, lineIndex) => {
      const lowerLine = line.toLowerCase();
      let startIndex = 0;
      
      while (true) {
        const index = lowerLine.indexOf(query, startIndex);
        if (index === -1) break;

        const contextStart = Math.max(0, index - 20);
        const contextEnd = Math.min(line.length, index + query.length + 20);
        const context = line.substring(contextStart, contextEnd);
        
        results.push({
          text: line.substring(index, index + query.length),
          index: index,
          context: context,
          lineNumber: lineIndex + 1,
        });

        startIndex = index + 1;
      }
    });

    setSearchResults(results);
    setSelectedResult(0);
    setIsSearching(false);
  }, [searchQuery, content]);

  useEffect(() => {
    performSearch;
  }, [performSearch]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'Enter':
          e.preventDefault();
          if (searchResults.length > 0) {
            navigateToResult(searchResults[selectedResult]);
          }
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSelectedResult(prev => 
            prev < searchResults.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedResult(prev => 
            prev > 0 ? prev - 1 : searchResults.length - 1
          );
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, searchResults, selectedResult, onClose]);

  const navigateToResult = (result: SearchResult) => {
    // Scroll to the result in the markdown viewer
    const element = document.querySelector(`[data-line="${result.lineNumber}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.classList.add('highlight-search-result');
      setTimeout(() => {
        element.classList.remove('highlight-search-result');
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '80px'
      }}
    >
      <div 
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4"
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          width: '100%',
          maxWidth: '672px',
          margin: '0 16px'
        }}
      >
        {/* Header */}
        <div 
          className="flex items-center justify-between p-4 border-b border-gray-200"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            borderBottom: '1px solid #e5e7eb'
          }}
        >
          <h3 
            className="text-lg font-semibold text-gray-900"
            style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}
          >
            Search Document
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            style={{ color: '#9ca3af' }}
          >
            <span className="text-xl">×</span>
          </button>
        </div>

        {/* Search Input */}
        <div 
          className="p-4 border-b border-gray-200"
          style={{
            padding: '16px',
            borderBottom: '1px solid #e5e7eb'
          }}
        >
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in document..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              style={{
                width: '100%',
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                outline: 'none'
              }}
              autoFocus
            />
            {isSearching && (
              <div 
                className="absolute right-3 top-2.5"
                style={{ position: 'absolute', right: '12px', top: '10px' }}
              >
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              </div>
            )}
          </div>
        </div>

        {/* Search Results */}
        <div 
          className="max-h-96 overflow-y-auto"
          style={{ maxHeight: '384px', overflowY: 'auto' }}
        >
          {searchResults.length === 0 && searchQuery.trim() && !isSearching ? (
            <div 
              className="p-4 text-center text-gray-500"
              style={{ padding: '16px', textAlign: 'center', color: '#6b7280' }}
            >
              No results found for "{searchQuery}"
            </div>
          ) : searchResults.length > 0 ? (
            <div>
              <div 
                className="px-4 py-2 bg-gray-50 text-sm text-gray-600 border-b border-gray-200"
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#f9fafb',
                  fontSize: '14px',
                  color: '#6b7280',
                  borderBottom: '1px solid #e5e7eb'
                }}
              >
                {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
              </div>
              {searchResults.map((result, index) => (
                <div
                  key={`${result.lineNumber}-${result.index}`}
                  onClick={() => navigateToResult(result)}
                  className={`px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 ${
                    index === selectedResult ? 'bg-blue-50' : ''
                  }`}
                  style={{
                    padding: '12px 16px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #f3f4f6',
                    backgroundColor: index === selectedResult ? '#eff6ff' : 'transparent'
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div 
                        className="text-sm font-medium text-gray-900 mb-1"
                        style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '4px' }}
                      >
                        Line {result.lineNumber}
                      </div>
                      <div 
                        className="text-sm text-gray-600"
                        style={{ fontSize: '14px', color: '#6b7280' }}
                      >
                        ...{result.context}...
                      </div>
                    </div>
                    <div 
                      className="text-xs text-gray-400 ml-2"
                      style={{ fontSize: '12px', color: '#9ca3af', marginLeft: '8px' }}
                    >
                      {index + 1}/{searchResults.length}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div 
              className="p-4 text-center text-gray-500"
              style={{ padding: '16px', textAlign: 'center', color: '#6b7280' }}
            >
              Start typing to search...
            </div>
          )}
        </div>

        {/* Footer */}
        <div 
          className="p-4 bg-gray-50 rounded-b-lg"
          style={{
            padding: '16px',
            backgroundColor: '#f9fafb',
            borderBottomLeftRadius: '12px',
            borderBottomRightRadius: '12px'
          }}
        >
          <div 
            className="text-xs text-gray-500 space-y-1"
            style={{ fontSize: '12px', color: '#6b7280' }}
          >
            <div>Press <kbd className="px-1 py-0.5 bg-white border rounded">Enter</kbd> to navigate to result</div>
            <div>Use <kbd className="px-1 py-0.5 bg-white border rounded">↑</kbd> <kbd className="px-1 py-0.5 bg-white border rounded">↓</kbd> to navigate results</div>
            <div>Press <kbd className="px-1 py-0.5 bg-white border rounded">Esc</kbd> to close</div>
          </div>
        </div>
      </div>
    </div>
  );
};
