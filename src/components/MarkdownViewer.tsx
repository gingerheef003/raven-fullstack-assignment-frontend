import React, { useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { useDocumentStore } from '../stores/documentStore';
import type { TextSelection } from '../types';

interface MarkdownViewerProps {
  className?: string;
}

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ className = '' }) => {
  const { content, setSelection } = useDocumentStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelectionChange = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      setSelection(null);
      return;
    }

    const range = selection.getRangeAt(0);
    const selectedText = selection.toString().trim();
    
    if (selectedText.length === 0) {
      setSelection(null);
      return;
    }

    // Calculate the start and end positions relative to the content
    const container = containerRef.current;
    if (!container) return;

    const containerText = container.textContent || '';
    const startOffset = range.startOffset;
    
    // Find the actual start and end positions in the original content
    let start = 0;
    let end = 0;
    
    // This is a simplified approach - in a real implementation,
    // you'd need more sophisticated text position mapping
    const beforeSelection = containerText.substring(0, startOffset);
    
    start = content.indexOf(selectedText, beforeSelection.length);
    end = start + selectedText.length;

    if (start !== -1) {
      const textSelection: TextSelection = {
        start,
        end,
        text: selectedText,
      };
      setSelection(textSelection);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mouseup', handleSelectionChange);
      container.addEventListener('keyup', handleSelectionChange);
      
      return () => {
        container.removeEventListener('mouseup', handleSelectionChange);
        container.removeEventListener('keyup', handleSelectionChange);
      };
    }
  }, [content]);

  return (
    <div 
      className={`h-full overflow-hidden bg-white ${className}`}
      style={{
        height: '100%',
        overflow: 'hidden',
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div 
        className="h-full overflow-y-auto"
        style={{
          height: '100%',
          overflowY: 'auto',
          overflowX: 'hidden'
        }}
      >
        <div 
          className="p-6 max-w-none"
          style={{
            padding: '24px',
            maxWidth: 'none'
          }}
        >
          <div
            ref={containerRef}
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:text-gray-800 prose-pre:bg-gray-100 prose-pre:border prose-pre:border-gray-200"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // Custom components for better styling
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold text-gray-900 mb-6 mt-8 first:mt-0 border-b border-gray-200 pb-2">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-6 border-b border-gray-100 pb-1">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-5">
                    {children}
                  </h3>
                ),
                h4: ({ children }) => (
                  <h4 className="text-lg font-semibold text-gray-900 mb-2 mt-4">
                    {children}
                  </h4>
                ),
                p: ({ children }) => (
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {children}
                  </p>
                ),
                code: ({ children, className }) => {
                  const match = /language-(\w+)/.exec(className || '');
                  
                  if (match) {
                    return (
                      <SyntaxHighlighter
                        style={tomorrow}
                        language={match[1]}
                        PreTag="div"
                        className="rounded-lg"
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    );
                  }
                  
                  return (
                    <code className="bg-gray-100 text-gray-800 px-1 py-0.5 rounded text-sm font-mono">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="bg-gray-100 border border-gray-200 rounded-lg p-4 overflow-x-auto mb-4">
                    {children}
                  </pre>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto mb-4 border border-gray-200 rounded-lg">
                    <table className="min-w-full">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="bg-gray-100 border-b border-gray-200 px-4 py-2 text-left font-semibold text-gray-900">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-gray-200 px-4 py-2 text-gray-700">
                    {children}
                  </td>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-500 pl-4 py-2 my-4 bg-blue-50 italic text-gray-700">
                    {children}
                  </blockquote>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mb-4 space-y-1 text-gray-700">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mb-4 space-y-1 text-gray-700">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="text-gray-700">
                    {children}
                  </li>
                ),
                a: ({ href, children }) => (
                  <a 
                    href={href} 
                    className="text-blue-600 hover:text-blue-800 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {children}
                  </a>
                ),
                img: ({ src, alt }) => (
                  <div className="my-4">
                    <img 
                      src={src} 
                      alt={alt} 
                      className="max-w-full h-auto rounded-lg border border-gray-200"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {alt && (
                      <p className="text-sm text-gray-500 mt-2 italic text-center">
                        {alt}
                      </p>
                    )}
                  </div>
                ),
                hr: () => (
                  <hr className="border-gray-300 my-8" />
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};
