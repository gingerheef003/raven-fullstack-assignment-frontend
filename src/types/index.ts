// Document and content types
export interface DocumentContent {
  id: string;
  content: string;
  title: string;
  lastModified: Date;
}

export interface TextSelection {
  text: string;
  start: number;
  end: number;
  lineNumber: number;
}

// Chat and messaging types
export interface ChatMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  status: 'sending' | 'sent' | 'error';
}

export interface EditRequest {
  originalText: string;
  selectedText?: string;
  request: string;
  context?: string;
}

export interface EditProposal {
  id: string;
  originalText: string;
  proposedText: string;
  diff: DiffResult;
  request: string;
  timestamp: Date;
}

export interface DiffResult {
  added: string[];
  removed: string[];
  unchanged: string[];
}

// UI state types
export interface SplitPaneState {
  leftWidth: number;
  rightWidth: number;
  isResizing: boolean;
}

export interface DocumentState {
  content: string;
  selection: TextSelection | null;
  history: DocumentHistoryEntry[];
  currentIndex: number;
}

export interface DocumentHistoryEntry {
  id: string;
  content: string;
  timestamp: Date;
  description: string;
}

// API types (for future backend integration)
export interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
}

export interface EditApiRequest {
  text: string;
  selection?: TextSelection;
  request: string;
}

export interface EditApiResponse {
  proposedEdit: string;
  diff: DiffResult;
  confidence: number;
}
