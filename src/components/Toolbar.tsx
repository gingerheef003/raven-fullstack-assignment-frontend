import React from 'react';
import { useDocumentStore } from '../stores/documentStore';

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
    getDocumentStats 
  } = useDocumentStore();

  const stats = getDocumentStats();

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

  return (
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

        {/* Center - Undo/Redo controls */}
        <div className="flex items-center space-x-2">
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

        {/* Right side - Save and settings */}
        <div className="flex items-center space-x-3">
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
              backgroundColor: '#2563eb',
              color: 'white',
              borderRadius: '6px',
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
  );
};
