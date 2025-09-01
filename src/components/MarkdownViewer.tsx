import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { useDocumentStore } from '../stores/documentStore';

interface MarkdownViewerProps {
  className?: string;
}

export const MarkdownViewer: React.FC<MarkdownViewerProps> = React.memo(({ className = '' }) => {
  const { content, setSelection } = useDocumentStore();
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced selection handler to reduce performance impact
  const handleSelectionChange = useCallback(() => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      const selectedText = selection.toString();
      
      // Simple line number calculation (can be enhanced)
      const beforeSelection = content.substring(0, content.indexOf(selectedText));
      const lineNumber = beforeSelection.split('\n').length;
      
      setSelection({
        text: selectedText,
        start: content.indexOf(selectedText),
        end: content.indexOf(selectedText) + selectedText.length,
        lineNumber
      });
    } else {
      setSelection(null);
    }
  }, [content, setSelection]);

  useEffect(() => {
    // Throttle selection change events
    let timeoutId: NodeJS.Timeout;
    const throttledHandler = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleSelectionChange, 100);
    };

    document.addEventListener('selectionchange', throttledHandler);
    return () => {
      document.removeEventListener('selectionchange', throttledHandler);
      clearTimeout(timeoutId);
    };
  }, [handleSelectionChange]);

  // Memoize components to prevent unnecessary re-renders
  const components = useMemo(() => ({
    h1: ({ children, ...props }: any) => (
      <h1 
        {...props} 
        className="text-3xl font-bold text-gray-900 mb-4 mt-8"
        style={{ fontSize: '30px', fontWeight: '700', color: '#111827', marginBottom: '16px', marginTop: '32px' }}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }: any) => (
      <h2 
        {...props} 
        className="text-2xl font-semibold text-gray-900 mb-3 mt-6"
        style={{ fontSize: '24px', fontWeight: '600', color: '#111827', marginBottom: '12px', marginTop: '24px' }}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }: any) => (
      <h3 
        {...props} 
        className="text-xl font-medium text-gray-900 mb-2 mt-4"
        style={{ fontSize: '20px', fontWeight: '500', color: '#111827', marginBottom: '8px', marginTop: '16px' }}
      >
        {children}
      </h3>
    ),
    h4: ({ children, ...props }: any) => (
      <h4 
        {...props} 
        className="text-lg font-medium text-gray-900 mb-2 mt-4"
        style={{ fontSize: '18px', fontWeight: '500', color: '#111827', marginBottom: '8px', marginTop: '16px' }}
      >
        {children}
      </h4>
    ),
    h5: ({ children, ...props }: any) => (
      <h5 
        {...props} 
        className="text-base font-medium text-gray-900 mb-2 mt-4"
        style={{ fontSize: '16px', fontWeight: '500', color: '#111827', marginBottom: '8px', marginTop: '16px' }}
      >
        {children}
      </h5>
    ),
    h6: ({ children, ...props }: any) => (
      <h6 
        {...props} 
        className="text-sm font-medium text-gray-900 mb-2 mt-4"
        style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '8px', marginTop: '16px' }}
      >
        {children}
      </h6>
    ),
    p: ({ children, ...props }: any) => (
      <p 
        {...props} 
        className="text-gray-700 mb-4 leading-relaxed"
        style={{ color: '#374151', marginBottom: '16px', lineHeight: '1.6' }}
      >
        {children}
      </p>
    ),
    strong: ({ children, ...props }: any) => (
      <strong 
        {...props} 
        className="font-semibold text-gray-900"
        style={{ fontWeight: '600', color: '#111827' }}
      >
        {children}
      </strong>
    ),
    em: ({ children, ...props }: any) => (
      <em 
        {...props} 
        className="italic text-gray-800"
        style={{ fontStyle: 'italic', color: '#1f2937' }}
      >
        {children}
      </em>
    ),
    code: ({ className, children, ...props }: any) => {
      const match = /language-(\w+)/.exec(className || '');
      return !match ? (
        <code 
          {...props} 
          className="bg-gray-100 text-gray-800 px-1 py-0.5 rounded text-sm font-mono"
          style={{ 
            backgroundColor: '#f3f4f6', 
            color: '#1f2937', 
            padding: '2px 4px', 
            borderRadius: '4px', 
            fontSize: '14px', 
            fontFamily: 'monospace' 
          }}
        >
          {children}
        </code>
      ) : (
        <SyntaxHighlighter
          style={tomorrow}
          language={match[1]}
          PreTag="div"
          className="rounded-lg overflow-hidden"
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      );
    },
    pre: ({ children, ...props }: any) => (
      <pre 
        {...props} 
        className="bg-gray-100 border border-gray-200 rounded-lg p-4 overflow-x-auto mb-4"
        style={{ 
          backgroundColor: '#f3f4f6', 
          border: '1px solid #e5e7eb', 
          borderRadius: '8px', 
          padding: '16px', 
          overflowX: 'auto', 
          marginBottom: '16px' 
        }}
      >
        {children}
      </pre>
    ),
    blockquote: ({ children, ...props }: any) => (
      <blockquote 
        {...props} 
        className="border-l-4 border-blue-500 pl-4 italic text-gray-700 mb-4"
        style={{ 
          borderLeft: '4px solid #3b82f6', 
          paddingLeft: '16px', 
          fontStyle: 'italic', 
          color: '#374151', 
          marginBottom: '16px' 
        }}
      >
        {children}
      </blockquote>
    ),
    ul: ({ children, ...props }: any) => (
      <ul 
        {...props} 
        className="list-disc list-inside text-gray-700 mb-4 space-y-1"
        style={{ 
          listStyleType: 'disc', 
          listStylePosition: 'inside', 
          color: '#374151', 
          marginBottom: '16px' 
        }}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }: any) => (
      <ol 
        {...props} 
        className="list-decimal list-inside text-gray-700 mb-4 space-y-1"
        style={{ 
          listStyleType: 'decimal', 
          listStylePosition: 'inside', 
          color: '#374151', 
          marginBottom: '16px' 
        }}
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }: any) => (
      <li 
        {...props} 
        className="text-gray-700"
        style={{ color: '#374151' }}
      >
        {children}
      </li>
    ),
    a: ({ href, children, ...props }: any) => (
      <a 
        {...props} 
        href={href}
        className="text-blue-600 hover:text-blue-800 underline"
        style={{ color: '#2563eb', textDecoration: 'underline' }}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    img: ({ src, alt, ...props }: any) => (
      <img 
        {...props} 
        src={src} 
        alt={alt}
        className="max-w-full h-auto rounded-lg shadow-md my-4"
        style={{ 
          maxWidth: '100%', 
          height: 'auto', 
          borderRadius: '8px', 
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
          margin: '16px 0' 
        }}
      />
    ),
    table: ({ children, ...props }: any) => (
      <div className="overflow-x-auto mb-4">
        <table 
          {...props} 
          className="min-w-full border border-gray-200 rounded-lg"
          style={{ 
            minWidth: '100%', 
            border: '1px solid #e5e7eb', 
            borderRadius: '8px' 
          }}
        >
          {children}
        </table>
      </div>
    ),
    th: ({ children, ...props }: any) => (
      <th 
        {...props} 
        className="bg-gray-100 text-left p-3 border-b border-gray-200 font-semibold text-gray-900"
        style={{ 
          backgroundColor: '#f3f4f6', 
          textAlign: 'left', 
          padding: '12px', 
          borderBottom: '1px solid #e5e7eb', 
          fontWeight: '600', 
          color: '#111827' 
        }}
      >
        {children}
      </th>
    ),
    td: ({ children, ...props }: any) => (
      <td 
        {...props} 
        className="p-3 border-b border-gray-200 text-gray-700"
        style={{ 
          padding: '12px', 
          borderBottom: '1px solid #e5e7eb', 
          color: '#374151' 
        }}
      >
        {children}
      </td>
    ),
    hr: ({ ...props }: any) => (
      <hr 
        {...props} 
        className="border-gray-300 my-8"
        style={{ borderColor: '#d1d5db', margin: '32px 0' }}
      />
    ),
  }), []);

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
              components={components}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      <style>{`
        .highlight-search-result {
          background-color: #fef3c7 !important;
          border: 2px solid #f59e0b !important;
          border-radius: 4px;
          animation: highlight-pulse 2s ease-in-out;
        }

        @keyframes highlight-pulse {
          0%, 100% {
            background-color: #fef3c7;
            border-color: #f59e0b;
          }
          50% {
            background-color: #fde68a;
            border-color: #d97706;
          }
        }
      `}</style>
    </div>
  );
});

MarkdownViewer.displayName = 'MarkdownViewer';
