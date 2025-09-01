import { useEffect } from 'react';
import { SplitPane } from './components/SplitPane';
import { MarkdownViewer } from './components/MarkdownViewer';
import { ChatPanel } from './components/ChatPanel';
import { Toolbar } from './components/Toolbar';
// import { SplitPaneTest } from './components/SplitPaneTest';
import { useDocumentStore } from './stores/documentStore';
import { loadManualContent } from './utils/documentLoader';

function App() {
  const { loadDocument, undo, redo, saveDocument, canUndo, canRedo } = useDocumentStore();

  useEffect(() => {
    // Load the manual content when the app starts
    const initializeDocument = async () => {
      const content = await loadManualContent();
      loadDocument(content);
    };

    initializeDocument();
  }, [loadDocument]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in an input field
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
        return;
      }

      // Ctrl+Z or Cmd+Z for Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (canUndo()) {
          undo();
        }
      }

      // Ctrl+Y or Cmd+Y for Redo
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        if (canRedo()) {
          redo();
        }
      }

      // Ctrl+Shift+Z or Cmd+Shift+Z for Redo (alternative)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z') {
        e.preventDefault();
        if (canRedo()) {
          redo();
        }
      }

      // Ctrl+S or Cmd+S for Save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveDocument();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [undo, redo, saveDocument, canUndo, canRedo]);

  // Uncomment the line below to test the split pane functionality
  // return <SplitPaneTest />;

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Toolbar */}
      <Toolbar />
      
      {/* Main content area */}
      <div className="flex-1 overflow-hidden">
        <SplitPane
          left={<MarkdownViewer />}
          right={<ChatPanel />}
          defaultLeftWidth={60}
          minLeftWidth={300}
          minRightWidth={350}
        />
      </div>
    </div>
  );
}

export default App;
