import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '../stores/documentStore';

interface TocItem {
  id: string;
  title: string;
  level: number;
  lineNumber: number;
}

interface TableOfContentsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ isOpen, onClose }) => {
  const { content } = useDocumentStore();
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeSection, setActiveSection] = useState<string>('');

  // Extract table of contents from markdown content
  useEffect(() => {
    const lines = content.split('\n');
    const items: TocItem[] = [];

    lines.forEach((line, index) => {
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const title = headingMatch[2].trim();
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        items.push({
          id,
          title,
          level,
          lineNumber: index + 1,
        });
      }
    });

    setTocItems(items);
  }, [content]);

  // Track active section based on scroll position
  useEffect(() => {
         const handleScroll = () => {
       const windowHeight = window.innerHeight;
      
      // Find the section that's currently in view
      let currentSection = '';
      
      for (let i = tocItems.length - 1; i >= 0; i--) {
        const item = tocItems[i];
        const element = document.querySelector(`[data-line="${item.lineNumber}"]`);
        
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.3) {
            currentSection = item.id;
            break;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    if (isOpen) {
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Initial check
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen, tocItems]);

  const navigateToSection = (item: TocItem) => {
    const element = document.querySelector(`[data-line="${item.lineNumber}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getIndentStyle = (level: number) => {
    return {
      paddingLeft: `${(level - 1) * 16}px`,
    };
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
        className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4"
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          width: '100%',
          maxWidth: '384px',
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
            Table of Contents
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            style={{ color: '#9ca3af' }}
          >
            <span className="text-xl">×</span>
          </button>
        </div>

        {/* TOC Content */}
        <div 
          className="max-h-96 overflow-y-auto"
          style={{ maxHeight: '384px', overflowY: 'auto' }}
        >
          {tocItems.length === 0 ? (
            <div 
              className="p-4 text-center text-gray-500"
              style={{ padding: '16px', textAlign: 'center', color: '#6b7280' }}
            >
              No headings found in document
            </div>
          ) : (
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
                {tocItems.length} section{tocItems.length !== 1 ? 's' : ''}
              </div>
              {tocItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigateToSection(item)}
                  className={`px-4 py-2 cursor-pointer hover:bg-gray-50 border-b border-gray-100 ${
                    activeSection === item.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                  }`}
                  style={{
                    padding: '8px 16px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #f3f4f6',
                    backgroundColor: activeSection === item.id ? '#eff6ff' : 'transparent',
                    borderLeft: activeSection === item.id ? '4px solid #3b82f6' : 'none',
                    ...getIndentStyle(item.level)
                  }}
                >
                  <div 
                    className={`text-sm ${
                      item.level === 1 ? 'font-semibold' : 
                      item.level === 2 ? 'font-medium' : 'font-normal'
                    } ${
                      activeSection === item.id ? 'text-blue-700' : 'text-gray-700'
                    }`}
                    style={{
                      fontSize: '14px',
                      fontWeight: item.level === 1 ? '600' : item.level === 2 ? '500' : '400',
                      color: activeSection === item.id ? '#1d4ed8' : '#374151'
                    }}
                  >
                    {item.title}
                  </div>
                  <div 
                    className="text-xs text-gray-400 mt-1"
                    style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}
                  >
                    Line {item.lineNumber}
                  </div>
                </div>
              ))}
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
            className="text-xs text-gray-500"
            style={{ fontSize: '12px', color: '#6b7280' }}
          >
            Click any section to navigate to it
          </div>
        </div>
      </div>
    </div>
  );
};
