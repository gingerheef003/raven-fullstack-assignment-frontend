import React, { useState } from 'react';
import { useChatStore } from '../stores/chatStore';
import { useDocumentStore } from '../stores/documentStore';
import { EditProposalComponent } from './EditProposal';
import aiService, { type AIRequest } from '../services/aiService';

export const ChatPanel: React.FC = () => {
  const { 
    messages, 
    addMessage, 
    updateMessageStatus, 
    setCurrentProposal, 
    setIsLoading, 
    setError,
    currentProposal
  } = useChatStore();
  
  const { selection, content, applyEdit } = useDocumentStore();
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || messages.some(m => m.status === 'sending')) return;

    const userMessage = inputValue.trim();
    setInputValue('');

    // Add user message
    addMessage({
      type: 'user',
      content: userMessage,
      status: 'sent',
    });

    // Add AI message placeholder
    const aiMsgId = (Date.now() + 1).toString();
    addMessage({
      type: 'ai',
      content: '',
      status: 'sending',
    });

    setIsLoading(true);
    setError(null);

    try {
      // Prepare AI request
      const request: AIRequest = {
        message: userMessage,
        selectedText: selection?.text,
        documentContext: content.substring(0, 1000), // First 1000 chars for context
        documentTitle: 'Control Valve Sourcebook',
      };

      // Send to AI service
      const response = await aiService.sendMessage(request);

      // Update AI message
      updateMessageStatus(aiMsgId, 'sent');
      
      // Set current proposal if one was generated
      if (response.editProposal) {
        setCurrentProposal(response.editProposal);
      }

    } catch (error) {
      console.error('AI service error:', error);
      setError('Failed to get AI response. Please try again.');
      updateMessageStatus(aiMsgId, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptProposal = (proposal: any) => {
    try {
      // Apply the edit to the document
      applyEdit(proposal);
      
      // Clear the proposal
      setCurrentProposal(null);
      
      // Add a confirmation message
      addMessage({
        type: 'ai',
        content: `✅ Edit applied successfully! The changes have been made to your document.`,
        status: 'sent',
      });
      
    } catch (error) {
      console.error('Error applying edit:', error);
      setError('Failed to apply the edit. Please try again.');
    }
  };

  const handleRejectProposal = () => {
    setCurrentProposal(null);
    addMessage({
      type: 'ai',
      content: `❌ Edit rejected. No changes were made to your document.`,
      status: 'sent',
    });
  };

  const handleCloseProposal = () => {
    setCurrentProposal(null);
  };

  const getSelectionContext = () => {
    if (!selection) return null;
    return (
      <div 
        className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4"
        style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '16px'
        }}
      >
        <div 
          className="text-sm font-medium text-blue-900 mb-1"
          style={{ fontSize: '14px', fontWeight: '500', color: '#1e3a8a', marginBottom: '4px' }}
        >
          Selected Text:
        </div>
        <div 
          className="text-sm text-blue-800 bg-blue-100 p-2 rounded"
          style={{ fontSize: '14px', color: '#1e40af', backgroundColor: '#dbeafe', padding: '8px', borderRadius: '4px' }}
        >
          "{selection.text}"
        </div>
      </div>
    );
  };

  return (
    <div 
      className="h-full flex flex-col"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f3f4f6'
      }}
    >
      {/* Header */}
      <div 
        className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0"
        style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #e5e7eb',
          padding: '16px 24px',
          flexShrink: 0
        }}
      >
        <h2 className="text-lg font-semibold text-gray-900">AI Assistant</h2>
        <p className="text-sm text-gray-600 mt-1">
          Ask me to edit your document
        </p>
      </div>

      {/* Selection Context */}
      {selection && (
        <div 
          className="px-6 py-4 flex-shrink-0"
          style={{
            padding: '16px 24px',
            flexShrink: 0
          }}
        >
          {getSelectionContext()}
        </div>
      )}

      {/* Error Message */}
      {messages.some(m => m.status === 'error') && (
        <div 
          className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex-shrink-0"
          style={{
            margin: '0 24px',
            marginTop: '16px',
            padding: '12px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            flexShrink: 0
          }}
        >
          <p 
            className="text-sm text-red-700"
            style={{ fontSize: '14px', color: '#b91c1c' }}
          >
            An error occurred. Please try again.
          </p>
        </div>
      )}

      {/* Messages - Independent Scroll Area */}
      <div 
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden'
        }}
      >
        <div 
          className="px-6 py-4 space-y-4"
          style={{
            padding: '16px 24px'
          }}
        >
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <div className="text-4xl mb-4">💬</div>
              <p className="text-lg font-medium mb-2">Start a conversation</p>
              <p className="text-sm">
                Ask me to edit your document or help with formatting
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-900'
                  }`}
                  style={{
                    maxWidth: message.type === 'user' ? '200px' : '400px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: message.type === 'user' ? '#2563eb' : 'white',
                    color: message.type === 'user' ? 'white' : '#111827',
                    border: message.type === 'user' ? 'none' : '1px solid #e5e7eb'
                  }}
                >
                  {message.status === 'sending' ? (
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
          
          {/* Current Edit Proposal */}
          {currentProposal && (
            <EditProposalComponent
              proposal={currentProposal}
              originalText={selection?.text}
              onAccept={handleAcceptProposal}
              onReject={handleRejectProposal}
              onClose={handleCloseProposal}
            />
          )}
        </div>
      </div>

      {/* Input */}
      <div 
        className="bg-white border-t border-gray-200 px-6 py-4 flex-shrink-0"
        style={{
          backgroundColor: 'white',
          borderTop: '1px solid #e5e7eb',
          padding: '16px 24px',
          flexShrink: 0
        }}
      >
        <form onSubmit={handleSubmit} className="flex space-x-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me to edit your document..."
            className="flex-1 input-field"
            disabled={messages.some(m => m.status === 'sending')}
            style={{
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px'
            }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || messages.some(m => m.status === 'sending')}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              opacity: (!inputValue.trim() || messages.some(m => m.status === 'sending')) ? 0.5 : 1,
              cursor: (!inputValue.trim() || messages.some(m => m.status === 'sending')) ? 'not-allowed' : 'pointer'
            }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};
