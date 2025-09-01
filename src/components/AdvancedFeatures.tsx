import React, { useMemo } from 'react';
import { useDocumentStore } from '../stores/documentStore';

interface DocumentStats {
  wordCount: number;
  characterCount: number;
  lineCount: number;
  readingTime: number;
  headingCount: number;
  codeBlockCount: number;
  linkCount: number;
  imageCount: number;
}

interface AdvancedFeaturesProps {
  className?: string;
}

export const AdvancedFeatures: React.FC<AdvancedFeaturesProps> = React.memo(({ className = '' }) => {
  const { content } = useDocumentStore();

  const documentStats = useMemo((): DocumentStats => {
    const lines = content.split('\n');
    const words = content.split(/\s+/).filter(word => word.length > 0);
    const characters = content.length;
    const readingTime = Math.ceil(words.length / 200); // Average reading speed: 200 words/minute
    
    // Count different elements
    const headingCount = (content.match(/^#{1,6}\s/gm) || []).length;
    const codeBlockCount = (content.match(/```[\s\S]*?```/g) || []).length;
    const linkCount = (content.match(/\[([^\]]+)\]\(([^)]+)\)/g) || []).length;
    const imageCount = (content.match(/!\[([^\]]*)\]\(([^)]+)\)/g) || []).length;

    return {
      wordCount: words.length,
      characterCount: characters,
      lineCount: lines.length,
      readingTime,
      headingCount,
      codeBlockCount,
      linkCount,
      imageCount
    };
  }, [content]);

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  return (
    <div 
      className={`bg-white border border-gray-200 rounded-lg shadow-sm ${className}`}
      style={{
        backgroundColor: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
      }}
    >
      <div 
        className="p-4 border-b border-gray-200"
        style={{
          padding: '16px',
          borderBottom: '1px solid #e5e7eb'
        }}
      >
        <h3 
          className="text-lg font-semibold text-gray-900 mb-2"
          style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}
        >
          📊 Document Statistics
        </h3>
        <p 
          className="text-sm text-gray-600"
          style={{ fontSize: '14px', color: '#6b7280' }}
        >
          Real-time analysis of your document
        </p>
      </div>

      <div 
        className="p-4 space-y-4"
        style={{ padding: '16px' }}
      >
        {/* Basic Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div 
            className="bg-blue-50 p-3 rounded-lg"
            style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '8px' }}
          >
            <div 
              className="text-2xl font-bold text-blue-600"
              style={{ fontSize: '24px', fontWeight: '700', color: '#2563eb' }}
            >
              {formatNumber(documentStats.wordCount)}
            </div>
            <div 
              className="text-sm text-blue-700"
              style={{ fontSize: '14px', color: '#1d4ed8' }}
            >
              Words
            </div>
          </div>

          <div 
            className="bg-green-50 p-3 rounded-lg"
            style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '8px' }}
          >
            <div 
              className="text-2xl font-bold text-green-600"
              style={{ fontSize: '24px', fontWeight: '700', color: '#16a34a' }}
            >
              {formatNumber(documentStats.characterCount)}
            </div>
            <div 
              className="text-sm text-green-700"
              style={{ fontSize: '14px', color: '#15803d' }}
            >
              Characters
            </div>
          </div>

          <div 
            className="bg-purple-50 p-3 rounded-lg"
            style={{ backgroundColor: '#faf5ff', padding: '12px', borderRadius: '8px' }}
          >
            <div 
              className="text-2xl font-bold text-purple-600"
              style={{ fontSize: '24px', fontWeight: '700', color: '#9333ea' }}
            >
              {formatNumber(documentStats.lineCount)}
            </div>
            <div 
              className="text-sm text-purple-700"
              style={{ fontSize: '14px', color: '#7c3aed' }}
            >
              Lines
            </div>
          </div>

          <div 
            className="bg-orange-50 p-3 rounded-lg"
            style={{ backgroundColor: '#fff7ed', padding: '12px', borderRadius: '8px' }}
          >
            <div 
              className="text-2xl font-bold text-orange-600"
              style={{ fontSize: '24px', fontWeight: '700', color: '#ea580c' }}
            >
              {documentStats.readingTime}
            </div>
            <div 
              className="text-sm text-orange-700"
              style={{ fontSize: '14px', color: '#c2410c' }}
            >
              Min Read
            </div>
          </div>
        </div>

        {/* Element Counts */}
        <div>
          <h4 
            className="text-sm font-medium text-gray-900 mb-3"
            style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '12px' }}
          >
            Document Elements
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div 
              className="flex items-center justify-between p-2 bg-gray-50 rounded"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '8px', 
                backgroundColor: '#f9fafb', 
                borderRadius: '4px' 
              }}
            >
              <span 
                className="text-sm text-gray-700"
                style={{ fontSize: '14px', color: '#374151' }}
              >
                Headings
              </span>
              <span 
                className="text-sm font-medium text-gray-900"
                style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}
              >
                {documentStats.headingCount}
              </span>
            </div>

            <div 
              className="flex items-center justify-between p-2 bg-gray-50 rounded"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '8px', 
                backgroundColor: '#f9fafb', 
                borderRadius: '4px' 
              }}
            >
              <span 
                className="text-sm text-gray-700"
                style={{ fontSize: '14px', color: '#374151' }}
              >
                Code Blocks
              </span>
              <span 
                className="text-sm font-medium text-gray-900"
                style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}
              >
                {documentStats.codeBlockCount}
              </span>
            </div>

            <div 
              className="flex items-center justify-between p-2 bg-gray-50 rounded"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '8px', 
                backgroundColor: '#f9fafb', 
                borderRadius: '4px' 
              }}
            >
              <span 
                className="text-sm text-gray-700"
                style={{ fontSize: '14px', color: '#374151' }}
              >
                Links
              </span>
              <span 
                className="text-sm font-medium text-gray-900"
                style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}
              >
                {documentStats.linkCount}
              </span>
            </div>

            <div 
              className="flex items-center justify-between p-2 bg-gray-50 rounded"
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '8px', 
                backgroundColor: '#f9fafb', 
                borderRadius: '4px' 
              }}
            >
              <span 
                className="text-sm text-gray-700"
                style={{ fontSize: '14px', color: '#374151' }}
              >
                Images
              </span>
              <span 
                className="text-sm font-medium text-gray-900"
                style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}
              >
                {documentStats.imageCount}
              </span>
            </div>
          </div>
        </div>

        {/* Reading Progress */}
        <div>
          <h4 
            className="text-sm font-medium text-gray-900 mb-3"
            style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '12px' }}
          >
            Reading Progress
          </h4>
          <div 
            className="bg-gray-200 rounded-full h-2"
            style={{ backgroundColor: '#e5e7eb', borderRadius: '9999px', height: '8px' }}
          >
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                backgroundColor: '#2563eb', 
                height: '8px', 
                borderRadius: '9999px',
                width: `${Math.min((documentStats.wordCount / 1000) * 100, 100)}%`,
                transition: 'all 0.3s ease'
              }}
            />
          </div>
          <div 
            className="text-xs text-gray-500 mt-1"
            style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}
          >
            {Math.round((documentStats.wordCount / 1000) * 100)}% of a typical 1000-word document
          </div>
        </div>
      </div>
    </div>
  );
});

AdvancedFeatures.displayName = 'AdvancedFeatures';
