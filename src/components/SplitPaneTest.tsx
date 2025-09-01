import React from 'react';
import { SplitPane } from './SplitPane';

export const SplitPaneTest: React.FC = () => {
  const leftPanel = (
    <div 
      style={{
        height: '100%',
        backgroundColor: '#dbeafe',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Left Panel</h2>
      <p>This is the left panel content. You should be able to resize this panel by dragging the divider.</p>
      <div style={{ marginTop: '16px', padding: '8px', backgroundColor: '#bfdbfe', borderRadius: '4px' }}>
        <p style={{ fontSize: '14px' }}>Current width: 60% (default)</p>
        <p style={{ fontSize: '14px' }}>Min width: 300px</p>
      </div>
    </div>
  );

  const rightPanel = (
    <div 
      style={{
        height: '100%',
        backgroundColor: '#dcfce7',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Right Panel</h2>
      <p>This is the right panel content. The split pane should be fully functional.</p>
      <div style={{ marginTop: '16px', padding: '8px', backgroundColor: '#bbf7d0', borderRadius: '4px' }}>
        <p style={{ fontSize: '14px' }}>Current width: 40% (calculated)</p>
        <p style={{ fontSize: '14px' }}>Min width: 350px</p>
      </div>
    </div>
  );

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ backgroundColor: '#e5e7eb', padding: '16px', borderBottom: '1px solid #d1d5db' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold' }}>Split Pane Test</h1>
        <p style={{ fontSize: '14px', color: '#6b7280' }}>Try dragging the divider between the panels to resize them.</p>
      </div>
      <div style={{ flex: 1 }}>
        <SplitPane
          left={leftPanel}
          right={rightPanel}
          defaultLeftWidth={60}
          minLeftWidth={300}
          minRightWidth={350}
        />
      </div>
    </div>
  );
};
