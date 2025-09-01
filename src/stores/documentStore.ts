import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TextSelection } from '../types';
import type { EditProposal } from '../services/aiService';
import { saveDocumentVersion, restoreDocumentVersion, getRecoveryStats } from '../utils/documentRecovery';

interface DocumentState {
  content: string;
  selection: TextSelection | null;
  history: string[];
  historyIndex: number;
  lastSaved: Date | null;
  isDirty: boolean;
  autoSaveEnabled: boolean;
  recoveryEnabled: boolean;
}

interface DocumentActions {
  setContent: (content: string) => void;
  setSelection: (selection: TextSelection | null) => void;
  applyEdit: (proposal: EditProposal) => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  loadDocument: (content: string) => void;
  saveDocument: () => void;
  clearHistory: () => void;
  toggleAutoSave: () => void;
  toggleRecovery: () => void;
  getDocumentStats: () => { totalChanges: number; lastModified: Date | null };
  restoreFromVersion: (versionId: string) => boolean;
  getRecoveryStats: () => { totalVersions: number; lastBackup: Date | null; autoSaveCount: number };
}

const STORAGE_KEY = 'document-content';
const HISTORY_LIMIT = 50; // Maximum number of history entries

const initialState: DocumentState = {
  content: '',
  selection: null,
  history: [''],
  historyIndex: 0,
  lastSaved: null,
  isDirty: false,
  autoSaveEnabled: true,
  recoveryEnabled: true,
};

export const useDocumentStore = create<DocumentState & DocumentActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      setContent: (content) => {
        const { history, historyIndex, autoSaveEnabled, recoveryEnabled } = get();
        
        // Add to history if content changed
        if (content !== history[historyIndex]) {
          const newHistory = history.slice(0, historyIndex + 1);
          newHistory.push(content);
          
          // Limit history size
          if (newHistory.length > HISTORY_LIMIT) {
            newHistory.shift();
          }
          
          const newState = {
            content,
            history: newHistory,
            historyIndex: newHistory.length - 1,
            isDirty: true,
          };

          set(newState);

          // Save version for recovery
          if (recoveryEnabled) {
            saveDocumentVersion(content, 'Manual edit', false);
          }

          // Auto-save if enabled
          if (autoSaveEnabled) {
            setTimeout(() => {
              get().saveDocument();
            }, 1000); // Debounce auto-save
          }
        } else {
          set({ content });
        }
      },

      setSelection: (selection) => {
        set({ selection });
      },

      applyEdit: (proposal) => {
        const { content, history, historyIndex, autoSaveEnabled, recoveryEnabled } = get();
        
        // Validate proposal
        if (proposal.start < 0 || proposal.end > content.length || proposal.start > proposal.end) {
          console.error('Invalid edit proposal:', proposal);
          return;
        }

        let newContent = content;
        
        switch (proposal.type) {
          case 'insert':
            newContent = content.slice(0, proposal.start) + proposal.newText + content.slice(proposal.start);
            break;
            
          case 'replace':
            newContent = content.slice(0, proposal.start) + proposal.newText + content.slice(proposal.end);
            break;
            
          case 'delete':
            newContent = content.slice(0, proposal.start) + content.slice(proposal.end);
            break;
            
          case 'format':
            newContent = content.slice(0, proposal.start) + proposal.newText + content.slice(proposal.end);
            break;
            
          default:
            console.error('Unknown edit type:', proposal.type);
            return;
        }

        // Add to history
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(newContent);
        
        // Limit history size
        if (newHistory.length > HISTORY_LIMIT) {
          newHistory.shift();
        }
        
        const newState = {
          content: newContent,
          history: newHistory,
          historyIndex: newHistory.length - 1,
          selection: null, // Clear selection after applying edit
          isDirty: true,
        };

        set(newState);

        // Save version for recovery
        if (recoveryEnabled) {
          saveDocumentVersion(newContent, `AI ${proposal.type} edit`, false);
        }

        // Auto-save if enabled
        if (autoSaveEnabled) {
          setTimeout(() => {
            get().saveDocument();
          }, 1000); // Debounce auto-save
        }
      },

      undo: () => {
        const { history, historyIndex, recoveryEnabled } = get();
        if (historyIndex > 0) {
          const newContent = history[historyIndex - 1];
          set({
            content: newContent,
            historyIndex: historyIndex - 1,
            isDirty: true,
          });

          // Save version for recovery
          if (recoveryEnabled) {
            saveDocumentVersion(newContent, 'Undo operation', false);
          }
        }
      },

      redo: () => {
        const { history, historyIndex, recoveryEnabled } = get();
        if (historyIndex < history.length - 1) {
          const newContent = history[historyIndex + 1];
          set({
            content: newContent,
            historyIndex: historyIndex + 1,
            isDirty: true,
          });

          // Save version for recovery
          if (recoveryEnabled) {
            saveDocumentVersion(newContent, 'Redo operation', false);
          }
        }
      },

      canUndo: () => {
        return get().historyIndex > 0;
      },

      canRedo: () => {
        const { history, historyIndex } = get();
        return historyIndex < history.length - 1;
      },

      loadDocument: (content) => {
        set({
          content,
          history: [content],
          historyIndex: 0,
          selection: null,
          isDirty: false,
          lastSaved: new Date(),
        });

        // Save initial version for recovery
        if (get().recoveryEnabled) {
          saveDocumentVersion(content, 'Document loaded', false);
        }
      },

      saveDocument: () => {
        const { content, recoveryEnabled } = get();
        try {
          localStorage.setItem(STORAGE_KEY, content);
          set({
            lastSaved: new Date(),
            isDirty: false,
          });

          // Save version for recovery
          if (recoveryEnabled) {
            saveDocumentVersion(content, 'Manual save', true);
          }
        } catch (error) {
          console.error('Failed to save document:', error);
        }
      },

      clearHistory: () => {
        const { content } = get();
        set({
          history: [content],
          historyIndex: 0,
          isDirty: false,
        });
      },

      toggleAutoSave: () => {
        const { autoSaveEnabled } = get();
        set({ autoSaveEnabled: !autoSaveEnabled });
      },

      toggleRecovery: () => {
        const { recoveryEnabled } = get();
        set({ recoveryEnabled: !recoveryEnabled });
      },

      getDocumentStats: () => {
        const { history, lastSaved } = get();
        return {
          totalChanges: history.length - 1, // Subtract initial state
          lastModified: lastSaved,
        };
      },

      restoreFromVersion: (versionId: string) => {
        const restoredContent = restoreDocumentVersion(versionId);
        if (restoredContent) {
          get().loadDocument(restoredContent);
          return true;
        }
        return false;
      },

      getRecoveryStats: () => {
        return getRecoveryStats();
      },
    }),
    {
      name: 'document-store',
      partialize: (state) => ({
        content: state.content,
        lastSaved: state.lastSaved ? state.lastSaved.toISOString() : null,
        autoSaveEnabled: state.autoSaveEnabled,
        recoveryEnabled: state.recoveryEnabled,
      }),
      onRehydrateStorage: () => (state) => {
        // Convert string dates back to Date objects after rehydration
        if (state && state.lastSaved && typeof state.lastSaved === 'string') {
          state.lastSaved = new Date(state.lastSaved);
        }
      },
    }
  )
);
