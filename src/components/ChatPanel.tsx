import React, { useState, useCallback, useMemo } from 'react';
import { useChatStore } from '../stores/chatStore';
import { useDocumentStore } from '../stores/documentStore';
import { EditProposalComponent } from './EditProposal';

interface ChatPanelProps {
  className?: string;
}

export const ChatPanel: React.FC<ChatPanelProps> = React.memo(({ className = '' }) => {
  const { 
    messages, 
    currentProposal, 
    isLoading, 
    error,
    addMessage, 
    setCurrentProposal, 
    setError
  } = useChatStore();
  
  const { selection, applyEdit } = useDocumentStore();
  const [inputValue, setInputValue] = useState('');

  // Memoize the selection context to prevent unnecessary re-renders
  const selectionContext = useMemo(() => {
    if (!selection) return null;
    return (
      <div 
        className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4 text-sm text-blue-800"
        style={{
          backgroundColor: '#eff6ff',
          borderLeft: '4px solid #60a5fa',
          padding: '12px',
          marginBottom: '16px',
          fontSize: '14px',
          color: '#1e40af'
        }}
      >
        <strong>Selected Text:</strong> {selection.text}
        <br />
        <span className="text-blue-600">Line {selection.lineNumber}</span>
      </div>
    );
  }, [selection]);

  // Memoize error message to prevent unnecessary re-renders
  const errorMessage = useMemo(() => {
    if (!error) return null;
    return (
      <div 
        className="bg-red-50 border-l-4 border-red-400 p-3 mb-4 text-sm text-red-800"
        style={{
          backgroundColor: '#fef2f2',
          borderLeft: '4px solid #f87171',
          padding: '12px',
          marginBottom: '16px',
          fontSize: '14px',
          color: '#991b1b'
        }}
      >
        <strong>Error:</strong> {error}
        <button
          onClick={() => setError(null)}
          className="ml-2 text-red-600 hover:text-red-800 underline"
          style={{ marginLeft: '8px', color: '#dc2626', textDecoration: 'underline' }}
        >
          Dismiss
        </button>
      </div>
    );
  }, [error, setError]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    // Add user message immediately
    addMessage({
      content: userMessage,
      type: 'user',
      status: 'sent'
    });

    try {
      setError(null);
      
      // Simulate AI response for now (mock implementation)
      setTimeout(() => {
        addMessage({
          content: `I understand you want to: "${userMessage}". This is a mock response for performance testing.`,
          type: 'ai',
          status: 'sent'
        });
      }, 1000);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process request');
    }
  }, [inputValue, isLoading, addMessage, setError]);

  const handleAcceptProposal = useCallback((proposal: any) => {
    applyEdit(proposal);
    setCurrentProposal(null);
  }, [applyEdit, setCurrentProposal]);

  const handleRejectProposal = useCallback(() => {
    setCurrentProposal(null);
  }, [setCurrentProposal]);

  const handleCloseProposal = useCallback(() => {
    setCurrentProposal(null);
  }, [setCurrentProposal]);

  // Memoize example prompts to prevent re-creation
  const examplePrompts = useMemo(() => [
    "Fix typos in the highlighted text",
    "Add a new section about testing",
    "Format this as a checklist",
    "Improve the grammar",
    "Make this more concise"
  ], []);

  return (
    <div 
      className={`h-full flex flex-col bg-white ${className}`}
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white'
      }}
    >
      {/* Header */}
      <div 
        className="flex-shrink-0 p-4 border-b border-gray-200 bg-gray-50"
        style={{
          flexShrink: 0,
          padding: '16px',
          borderBottom: '1px solid #e5e7eb',
          backgroundColor: '#f9fafb'
        }}
      >
        <h2 
          className="text-lg font-semibold text-gray-900"
          style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}
        >
          AI Assistant
        </h2>
        <p 
          className="text-sm text-gray-600 mt-1"
          style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}
        >
          Ask me to edit, format, or improve your document
        </p>
      </div>

      {/* Selection Context */}
      {selectionContext}

      {/* Error Message */}
      {errorMessage}

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden'
        }}
      >
        <div 
          className="p-4 space-y-4"
          style={{ padding: '16px' }}
        >
          {messages.length === 0 ? (
            <div 
              className="text-center text-gray-500 py-8"
              style={{ textAlign: 'center', color: '#6b7280', padding: '32px 0' }}
            >
              <div 
                className="text-4xl mb-4"
                style={{ fontSize: '36px', marginBottom: '16px' }}
              >
                🤖
              </div>
              <h3 
                className="text-lg font-medium text-gray-900 mb-2"
                style={{ fontSize: '18px', fontWeight: '500', color: '#111827', marginBottom: '8px' }}
              >
                Start a conversation
              </h3>
              <p 
                className="text-sm text-gray-600 mb-4"
                style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}
              >
                Try these example prompts:
              </p>
              <div 
                className="space-y-2"
                style={{ marginTop: '8px' }}
              >
                {examplePrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setInputValue(prompt)}
                    className="block w-full text-left p-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px',
                      fontSize: '14px',
                      color: '#374151',
                      borderRadius: '4px'
                    }}
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                style={{
                  display: 'flex',
                  justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                  style={{
                    maxWidth: '320px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: message.type === 'user' ? '#2563eb' : '#f3f4f6',
                    color: message.type === 'user' ? 'white' : '#111827'
                  }}
                >
                  <p 
                    className="text-sm"
                    style={{ fontSize: '14px' }}
                  >
                    {message.content}
                  </p>
                  <p 
                    className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                    style={{
                      fontSize: '12px',
                      marginTop: '4px',
                      color: message.type === 'user' ? '#dbeafe' : '#6b7280'
                    }}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div className="flex justify-start">
              <div 
                className="bg-gray-100 text-gray-900 max-w-xs lg:max-w-md px-4 py-2 rounded-lg"
                style={{
                  backgroundColor: '#f3f4f6',
                  color: '#111827',
                  maxWidth: '320px',
                  padding: '8px 16px',
                  borderRadius: '8px'
                }}
              >
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                  <span className="text-sm">Thinking...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Proposal */}
      {currentProposal && (
        <div 
          className="flex-shrink-0 border-t border-gray-200"
          style={{
            flexShrink: 0,
            borderTop: '1px solid #e5e7eb'
          }}
        >
          <EditProposalComponent
            proposal={currentProposal}
            onAccept={handleAcceptProposal}
            onReject={handleRejectProposal}
            onClose={handleCloseProposal}
          />
        </div>
      )}

      {/* Input */}
      <div 
        className="flex-shrink-0 p-4 border-t border-gray-200"
        style={{
          flexShrink: 0,
          padding: '16px',
          borderTop: '1px solid #e5e7eb'
        }}
      >
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me to edit your document..."
            disabled={isLoading}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
            style={{
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              outline: 'none'
            }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              padding: '8px 16px',
              backgroundColor: '#2563eb',
              color: 'white',
              borderRadius: '8px'
            }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
});

ChatPanel.displayName = 'ChatPanel';
