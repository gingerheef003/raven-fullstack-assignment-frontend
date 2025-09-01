import React, { useState } from 'react';

interface Shortcut {
  key: string;
  description: string;
  category: string;
}

interface KeyboardShortcutsProps {
  className?: string;
}

export const KeyboardShortcuts: React.FC<KeyboardShortcutsProps> = React.memo(({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts: Shortcut[] = [
    // Document Navigation
    { key: 'Ctrl + Z', description: 'Undo last change', category: 'Document' },
    { key: 'Ctrl + Y', description: 'Redo last change', category: 'Document' },
    { key: 'Ctrl + Shift + Z', description: 'Redo last change (alternative)', category: 'Document' },
    { key: 'Ctrl + S', description: 'Save document', category: 'Document' },
    
    // Search & Navigation
    { key: 'Ctrl + F', description: 'Open search panel', category: 'Navigation' },
    { key: 'Ctrl + G', description: 'Open table of contents', category: 'Navigation' },
    { key: 'Esc', description: 'Close panels / Cancel selection', category: 'Navigation' },
    { key: 'Enter', description: 'Navigate to search result', category: 'Navigation' },
    { key: '↑ ↓', description: 'Navigate search results', category: 'Navigation' },
    
    // Chat & AI
    { key: 'Ctrl + Enter', description: 'Send chat message', category: 'AI' },
    { key: 'Ctrl + Shift + Enter', description: 'Send message with new line', category: 'AI' },
    
    // Text Selection
    { key: 'Shift + Arrow Keys', description: 'Select text', category: 'Selection' },
    { key: 'Ctrl + A', description: 'Select all text', category: 'Selection' },
    { key: 'Double Click', description: 'Select word', category: 'Selection' },
    { key: 'Triple Click', description: 'Select paragraph', category: 'Selection' },
    
    // Export & Tools
    { key: 'Ctrl + E', description: 'Open export dialog', category: 'Tools' },
    { key: 'Ctrl + P', description: 'Print document', category: 'Tools' },
    { key: 'F11', description: 'Toggle fullscreen', category: 'Tools' },
  ];

  const categories = ['Document', 'Navigation', 'AI', 'Selection', 'Tools'];

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  if (!isOpen) {
    return (
      <button
        onClick={toggleModal}
        className={`inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '8px 12px',
          fontSize: '14px',
          fontWeight: '500',
          color: '#374151',
          backgroundColor: 'white',
          border: '1px solid #d1d5db',
          borderRadius: '6px'
        }}
      >
        <span 
          className="mr-2"
          style={{ marginRight: '8px' }}
        >
          ⌨️
        </span>
        Keyboard Shortcuts
      </button>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 50,
        overflowY: 'auto'
      }}
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          transition: 'opacity 0.3s ease'
        }}
        onClick={toggleModal}
      />

      {/* Modal */}
      <div 
        className="flex items-center justify-center min-h-screen p-4"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: '16px'
        }}
      >
        <div 
          className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          style={{
            position: 'relative',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            maxWidth: '896px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'hidden'
          }}
        >
          {/* Header */}
          <div 
            className="flex items-center justify-between p-6 border-b border-gray-200"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px',
              borderBottom: '1px solid #e5e7eb'
            }}
          >
            <div>
              <h2 
                className="text-2xl font-bold text-gray-900"
                style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}
              >
                ⌨️ Keyboard Shortcuts
              </h2>
              <p 
                className="text-sm text-gray-600 mt-1"
                style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}
              >
                Master your document editing workflow
              </p>
            </div>
            <button
              onClick={toggleModal}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              style={{ color: '#9ca3af', transition: 'color 0.2s ease' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div 
            className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]"
            style={{
              padding: '24px',
              overflowY: 'auto',
              maxHeight: 'calc(90vh - 120px)'
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {categories.map((category) => (
                <div key={category}>
                  <h3 
                    className="text-lg font-semibold text-gray-900 mb-4"
                    style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}
                  >
                    {category}
                  </h3>
                  <div className="space-y-3">
                    {shortcuts
                      .filter((shortcut) => shortcut.category === category)
                      .map((shortcut, index) => (
                        <div 
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px',
                            backgroundColor: '#f9fafb',
                            borderRadius: '8px'
                          }}
                        >
                          <span 
                            className="text-sm text-gray-700"
                            style={{ fontSize: '14px', color: '#374151' }}
                          >
                            {shortcut.description}
                          </span>
                          <kbd 
                            className="px-2 py-1 text-xs font-semibold text-gray-800 bg-white border border-gray-300 rounded shadow-sm"
                            style={{
                              padding: '4px 8px',
                              fontSize: '12px',
                              fontWeight: '600',
                              color: '#1f2937',
                              backgroundColor: 'white',
                              border: '1px solid #d1d5db',
                              borderRadius: '4px',
                              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                            }}
                          >
                            {shortcut.key}
                          </kbd>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Tips */}
            <div 
              className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg"
              style={{
                marginTop: '32px',
                padding: '16px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '8px'
              }}
            >
              <h4 
                className="text-sm font-semibold text-blue-900 mb-2"
                style={{ fontSize: '14px', fontWeight: '600', color: '#1e3a8a', marginBottom: '8px' }}
              >
                💡 Pro Tips
              </h4>
              <ul 
                className="text-sm text-blue-800 space-y-1"
                style={{ fontSize: '14px', color: '#1e40af' }}
              >
                <li>• Use keyboard shortcuts for faster editing workflow</li>
                <li>• Combine shortcuts for powerful editing operations</li>
                <li>• Most shortcuts work in both panes</li>
                <li>• Press Esc to cancel any operation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

KeyboardShortcuts.displayName = 'KeyboardShortcuts';
