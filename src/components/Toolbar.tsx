import React, { useState } from 'react';
import { useDocumentStore } from '../stores/documentStore';
import { SearchPanel } from './SearchPanel';
import { TableOfContents } from './TableOfContents';
import { AdvancedFeatures } from './AdvancedFeatures';
import { KeyboardShortcuts } from './KeyboardShortcuts';
import { exportDocument, getSupportedFormats } from '../utils/exportUtils';

export const Toolbar: React.FC = () => {
  const { 
    canUndo, 
    canRedo, 
    undo, 
    redo, 
    saveDocument, 
    isDirty, 
    lastSaved, 
    autoSaveEnabled, 
    toggleAutoSave,
    getDocumentStats,
    content
  } = useDocumentStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('markdown');
  const [includeMetadata, setIncludeMetadata] = useState(true);

  const stats = getDocumentStats();
  const supportedFormats = getSupportedFormats();

  const formatLastSaved = (date: Date | null) => {
    if (!date) return 'Never';
    
    // Ensure date is a Date object (handle string conversion from localStorage)
    const dateObj = date instanceof Date ? date : new Date(date);
    
    // Check if the date is valid
    if (isNaN(dateObj.getTime())) return 'Never';
    
    const now = new Date();
    const diff = now.getTime() - dateObj.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return dateObj.toLocaleDateString();
  };

  const handleExport = async () => {
    try {
      await exportDocument(content, {
        format: exportFormat as any,
        filename: `control-valve-sourcebook.${exportFormat === 'markdown' ? 'md' : exportFormat === 'html' ? 'html' : exportFormat === 'txt' ? 'txt' : 'pdf'}`,
        includeMetadata,
      });
      setIsExportOpen(false);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <>
      <div 
        className="bg-white border-b border-gray-200 px-6 py-3"
        style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #e5e7eb',
          padding: '12px 24px'
        }}
      >
        <div className="flex items-center justify-between">
          {/* Left side - Document title and status */}
          <div className="flex items-center space-x-4">
            <div>
              <h1 
                className="text-lg font-semibold text-gray-900"
                style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}
              >
                Control Valve Sourcebook
              </h1>
              <div className="flex items-center space-x-2 mt-1">
                <div 
                  className={`w-2 h-2 rounded-full ${isDirty ? 'bg-yellow-500' : 'bg-green-500'}`}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: isDirty ? '#eab308' : '#22c55e'
                  }}
                />
                <span 
                  className="text-xs text-gray-500"
                  style={{ fontSize: '12px', color: '#6b7280' }}
                >
                  {isDirty ? 'Modified' : 'Saved'} • {stats.totalChanges} changes
                </span>
              </div>
            </div>
          </div>

          {/* Center - Navigation and Search */}
          <div className="flex items-center space-x-2">
            {/* Table of Contents */}
            <button
              onClick={() => setIsTocOpen(true)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border transition-colors hover:bg-gray-50"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                transition: 'all 0.2s'
              }}
            >
              <span className="text-sm">📋</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                TOC
              </span>
            </button>

            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border transition-colors hover:bg-gray-50"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                transition: 'all 0.2s'
              }}
            >
              <span className="text-sm">🔍</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                Search
              </span>
            </button>

            {/* Document Statistics */}
            <button
              onClick={() => setIsStatsOpen(!isStatsOpen)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border transition-colors hover:bg-gray-50"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                transition: 'all 0.2s'
              }}
            >
              <span className="text-sm">📊</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                Stats
              </span>
            </button>

            {/* Keyboard Shortcuts */}
            <KeyboardShortcuts />

            {/* Undo/Redo */}
            <button
              onClick={undo}
              disabled={!canUndo()}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                transition: 'all 0.2s',
                opacity: canUndo() ? 1 : 0.5,
                cursor: canUndo() ? 'pointer' : 'not-allowed'
              }}
            >
              <span className="text-sm">↶</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                Undo
              </span>
            </button>
            
            <button
              onClick={redo}
              disabled={!canRedo()}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                transition: 'all 0.2s',
                opacity: canRedo() ? 1 : 0.5,
                cursor: canRedo() ? 'pointer' : 'not-allowed'
              }}
            >
              <span className="text-sm">↷</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                Redo
              </span>
            </button>
          </div>

          {/* Right side - Export, Save and settings */}
          <div className="flex items-center space-x-3">
            {/* Export */}
            <button
              onClick={() => setIsExportOpen(true)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded border transition-colors hover:bg-gray-50"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                transition: 'all 0.2s'
              }}
            >
              <span className="text-sm">📤</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                Export
              </span>
            </button>

            {/* Auto-save toggle */}
            <div className="flex items-center space-x-2">
              <span 
                className="text-xs text-gray-500"
                style={{ fontSize: '12px', color: '#6b7280' }}
              >
                Auto-save
              </span>
              <button
                onClick={toggleAutoSave}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  autoSaveEnabled ? 'bg-blue-600' : 'bg-gray-200'
                }`}
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  height: '20px',
                  width: '36px',
                  alignItems: 'center',
                  borderRadius: '9999px',
                  transition: 'background-color 0.2s',
                  backgroundColor: autoSaveEnabled ? '#2563eb' : '#e5e7eb'
                }}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    autoSaveEnabled ? 'translate-x-5' : 'translate-x-1'
                  }`}
                  style={{
                    display: 'inline-block',
                    height: '12px',
                    width: '12px',
                    transform: autoSaveEnabled ? 'translateX(20px)' : 'translateX(4px)',
                    borderRadius: '50%',
                    backgroundColor: 'white',
                    transition: 'transform 0.2s'
                  }}
                />
              </button>
            </div>

            {/* Last saved indicator */}
            <div 
              className="text-xs text-gray-500"
              style={{ fontSize: '12px', color: '#6b7280' }}
            >
              Last saved: {formatLastSaved(lastSaved)}
            </div>

            {/* Manual save button */}
            <button
              onClick={saveDocument}
              disabled={!isDirty}
              className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: '6px',
                backgroundColor: '#2563eb',
                color: 'white',
                transition: 'background-color 0.2s',
                opacity: isDirty ? 1 : 0.5,
                cursor: isDirty ? 'pointer' : 'not-allowed'
              }}
            >
              <span className="text-sm">💾</span>
              <span 
                className="text-sm font-medium"
                style={{ fontSize: '14px', fontWeight: '500' }}
              >
                Save
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Panel */}
      <SearchPanel isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Table of Contents Panel */}
      <TableOfContents isOpen={isTocOpen} onClose={() => setIsTocOpen(false)} />

      {/* Document Statistics Modal */}
      {isStatsOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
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
                Document Statistics
              </h3>
              <button
                onClick={() => setIsStatsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
                style={{ color: '#9ca3af' }}
              >
                <span className="text-xl">×</span>
              </button>
            </div>
            <div 
              className="p-4"
              style={{ padding: '16px' }}
            >
              <AdvancedFeatures />
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {isExportOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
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
                Export Document
              </h3>
              <button
                onClick={() => setIsExportOpen(false)}
                className="text-gray-400 hover:text-gray-600"
                style={{ color: '#9ca3af' }}
              >
                <span className="text-xl">×</span>
              </button>
            </div>

            <div 
              className="p-4 space-y-4"
              style={{ padding: '16px' }}
            >
              {/* Format Selection */}
              <div>
                <label 
                  className="block text-sm font-medium text-gray-700 mb-2"
                  style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}
                >
                  Export Format
                </label>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    outline: 'none'
                  }}
                >
                  {supportedFormats.map((format) => (
                    <option key={format.value} value={format.value}>
                      {format.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Metadata Option */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="includeMetadata"
                  checked={includeMetadata}
                  onChange={(e) => setIncludeMetadata(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  style={{ height: '16px', width: '16px' }}
                />
                <label 
                  htmlFor="includeMetadata"
                  className="ml-2 block text-sm text-gray-700"
                  style={{ fontSize: '14px', color: '#374151', marginLeft: '8px' }}
                >
                  Include document metadata
                </label>
              </div>
            </div>

            <div 
              className="flex space-x-3 p-4 bg-gray-50 rounded-b-lg"
              style={{
                display: 'flex',
                padding: '16px',
                backgroundColor: '#f9fafb',
                borderBottomLeftRadius: '12px',
                borderBottomRightRadius: '12px'
              }}
            >
              <button
                onClick={() => setIsExportOpen(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                style={{
                  flex: 1,
                  padding: '8px 16px',
                  color: '#374151',
                  backgroundColor: 'white',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleExport}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                style={{
                  flex: 1,
                  padding: '8px 16px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  borderRadius: '8px'
                }}
              >
                Export
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
