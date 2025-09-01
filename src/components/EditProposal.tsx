import React from 'react';
import type { EditProposal } from '../services/aiService';

interface EditProposalProps {
  proposal: EditProposal;
  originalText?: string;
  onAccept: (proposal: EditProposal) => void;
  onReject: (proposal: EditProposal) => void;
  onClose: () => void;
}

export const EditProposalComponent: React.FC<EditProposalProps> = ({
  proposal,
  originalText,
  onAccept,
  onReject,
  onClose,
}) => {
  const getProposalTypeColor = (type: EditProposal['type']) => {
    switch (type) {
      case 'insert':
        return { bg: '#dcfce7', text: '#166534', border: '#bbf7d0' };
      case 'replace':
        return { bg: '#dbeafe', text: '#1e40af', border: '#bfdbfe' };
      case 'delete':
        return { bg: '#fef2f2', text: '#991b1b', border: '#fecaca' };
      case 'format':
        return { bg: '#f3e8ff', text: '#7c3aed', border: '#ddd6fe' };
      default:
        return { bg: '#f3f4f6', text: '#374151', border: '#d1d5db' };
    }
  };

  const getProposalTypeLabel = (type: EditProposal['type']) => {
    switch (type) {
      case 'insert':
        return 'Insert';
      case 'replace':
        return 'Replace';
      case 'delete':
        return 'Delete';
      case 'format':
        return 'Format';
      default:
        return 'Edit';
    }
  };

  const getProposalTypeIcon = (type: EditProposal['type']) => {
    switch (type) {
      case 'insert':
        return '➕';
      case 'replace':
        return '🔄';
      case 'delete':
        return '🗑️';
      case 'format':
        return '🎨';
      default:
        return '✏️';
    }
  };

  const formatConfidence = (confidence: number) => {
    return `${Math.round(confidence * 100)}%`;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return '#16a34a'; // Green
    if (confidence >= 0.7) return '#ca8a04'; // Yellow
    return '#dc2626'; // Red
  };

  const renderDiffPreview = () => {
    switch (proposal.type) {
      case 'replace':
        return (
          <div className="space-y-3">
            <div className="flex items-center">
              <span 
                className="text-red-600 text-sm font-mono mr-3"
                style={{ color: '#dc2626', fontSize: '14px', fontFamily: 'monospace', marginRight: '12px' }}
              >
                REMOVE
              </span>
              <div 
                className="flex-1 p-3 rounded border-l-4"
                style={{ 
                  backgroundColor: '#fef2f2', 
                  borderLeft: '4px solid #dc2626',
                  borderRadius: '8px'
                }}
              >
                <p className="text-sm text-red-800 font-mono">
                  {originalText || 'Selected text'}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <span 
                className="text-green-600 text-sm font-mono mr-3"
                style={{ color: '#16a34a', fontSize: '14px', fontFamily: 'monospace', marginRight: '12px' }}
              >
                ADD
              </span>
              <div 
                className="flex-1 p-3 rounded border-l-4"
                style={{ 
                  backgroundColor: '#f0fdf4', 
                  borderLeft: '4px solid #16a34a',
                  borderRadius: '8px'
                }}
              >
                <p className="text-sm text-green-800 font-mono">
                  {proposal.newText}
                </p>
              </div>
            </div>
          </div>
        );
        
      case 'insert':
        return (
          <div className="flex items-center">
            <span 
              className="text-green-600 text-sm font-mono mr-3"
              style={{ color: '#16a34a', fontSize: '14px', fontFamily: 'monospace', marginRight: '12px' }}
            >
              ADD
            </span>
            <div 
              className="flex-1 p-3 rounded border-l-4"
              style={{ 
                backgroundColor: '#f0fdf4', 
                borderLeft: '4px solid #16a34a',
                borderRadius: '8px'
              }}
            >
              <p className="text-sm text-green-800 font-mono">
                {proposal.newText}
              </p>
            </div>
          </div>
        );
        
      case 'delete':
        return (
          <div className="flex items-center">
            <span 
              className="text-red-600 text-sm font-mono mr-3"
              style={{ color: '#dc2626', fontSize: '14px', fontFamily: 'monospace', marginRight: '12px' }}
            >
              REMOVE
            </span>
            <div 
              className="flex-1 p-3 rounded border-l-4"
              style={{ 
                backgroundColor: '#fef2f2', 
                borderLeft: '4px solid #dc2626',
                borderRadius: '8px'
              }}
            >
              <p className="text-sm text-red-800 font-mono">
                {originalText || 'Selected text'}
              </p>
            </div>
          </div>
        );
        
      case 'format':
        return (
          <div className="space-y-3">
            <div className="flex items-center">
              <span 
                className="text-gray-600 text-sm font-mono mr-3"
                style={{ color: '#6b7280', fontSize: '14px', fontFamily: 'monospace', marginRight: '12px' }}
              >
                BEFORE
              </span>
              <div 
                className="flex-1 p-3 rounded border"
                style={{ 
                  backgroundColor: '#f9fafb', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              >
                <p className="text-sm text-gray-700 font-mono">
                  {originalText || 'Selected text'}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <span 
                className="text-purple-600 text-sm font-mono mr-3"
                style={{ color: '#7c3aed', fontSize: '14px', fontFamily: 'monospace', marginRight: '12px' }}
              >
                AFTER
              </span>
              <div 
                className="flex-1 p-3 rounded border-l-4"
                style={{ 
                  backgroundColor: '#faf5ff', 
                  borderLeft: '4px solid #7c3aed',
                  borderRadius: '8px'
                }}
              >
                <p className="text-sm text-purple-800 font-mono">
                  {proposal.newText}
                </p>
              </div>
            </div>
          </div>
        );
        
      default:
        return (
          <div className="p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">Preview not available for this edit type.</p>
          </div>
        );
    }
  };

  const colors = getProposalTypeColor(proposal.type);

  return (
    <div 
      className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 mb-4"
      style={{
        backgroundColor: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        padding: '24px',
        marginBottom: '16px'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div 
            className="flex items-center space-x-2 px-3 py-1 rounded-full border"
            style={{
              backgroundColor: colors.bg,
              color: colors.text,
              border: `1px solid ${colors.border}`,
              borderRadius: '9999px',
              padding: '6px 12px'
            }}
          >
            <span className="text-sm">{getProposalTypeIcon(proposal.type)}</span>
            <span className="text-sm font-medium">{getProposalTypeLabel(proposal.type)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span 
              className="text-sm text-gray-500"
              style={{ fontSize: '14px', color: '#6b7280' }}
            >
              Confidence:
            </span>
            <span 
              className="text-sm font-medium"
              style={{ 
                fontSize: '14px', 
                fontWeight: '500',
                color: getConfidenceColor(proposal.confidence)
              }}
            >
              {formatConfidence(proposal.confidence)}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
          style={{ 
            color: '#9ca3af',
            transition: 'color 0.2s'
          }}
        >
          <span className="text-lg">×</span>
        </button>
      </div>

      {/* Description */}
      <div 
        className="mb-4 p-3 rounded-lg"
        style={{
          backgroundColor: '#f8fafc',
          borderRadius: '8px',
          padding: '12px'
        }}
      >
        <p 
          className="text-sm text-gray-700"
          style={{ fontSize: '14px', color: '#374151' }}
        >
          {proposal.description}
        </p>
      </div>

      {/* Diff Preview */}
      <div 
        className="mb-4"
        style={{ marginBottom: '16px' }}
      >
        <div 
          className="text-xs font-medium text-gray-600 mb-3"
          style={{ 
            fontSize: '12px', 
            fontWeight: '500', 
            color: '#6b7280',
            marginBottom: '12px'
          }}
        >
          Preview Changes:
        </div>
        {renderDiffPreview()}
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button
          onClick={() => onAccept(proposal)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors"
          style={{
            flex: 1,
            backgroundColor: '#16a34a',
            color: 'white',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'background-color 0.2s'
          }}
        >
          ✅ Accept Changes
        </button>
        <button
          onClick={() => onReject(proposal)}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 px-4 rounded-lg text-sm font-medium transition-colors"
          style={{
            flex: 1,
            backgroundColor: '#e5e7eb',
            color: '#374151',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'background-color 0.2s'
          }}
        >
          ❌ Reject Changes
        </button>
      </div>
    </div>
  );
};
