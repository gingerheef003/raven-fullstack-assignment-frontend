// API Service abstraction layer for backend integration

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ChatRequest {
  message: string;
  selectedText?: string;
  documentContext?: string;
  userId?: string;
  sessionId?: string;
}

export interface ChatResponse {
  content: string;
  editProposal?: EditProposal;
  confidence: number;
  reasoning: string;
  tokensUsed?: number;
  processingTime?: number;
}

export interface EditProposal {
  type: 'insert' | 'replace' | 'delete' | 'format' | 'rewrite';
  start: number;
  end: number;
  newText: string;
  description: string;
  confidence: number;
}

export interface DocumentSaveRequest {
  content: string;
  metadata?: {
    title?: string;
    version?: string;
    lastModified?: Date;
  };
}

export interface DocumentSaveResponse {
  documentId: string;
  version: string;
  savedAt: Date;
}

export interface UserSession {
  userId: string;
  sessionId: string;
  expiresAt: Date;
}

class APIService {
  private baseURL: string;
  private apiKey?: string;
  private session: UserSession | null = null;

  constructor(baseURL: string = 'http://localhost:3001/api', apiKey?: string) {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<APIResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
         const headers: Record<string, string> = {
       'Content-Type': 'application/json',
       ...options.headers as Record<string, string>,
     };

     if (this.apiKey) {
       headers['Authorization'] = `Bearer ${this.apiKey}`;
     }

     if (this.session) {
       headers['X-Session-ID'] = this.session.sessionId;
     }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Chat/AI endpoints
  async sendChatMessage(request: ChatRequest): Promise<APIResponse<ChatResponse>> {
    return this.request<ChatResponse>('/chat', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async streamChatMessage(
    request: ChatRequest,
    onChunk: (chunk: string) => void,
    onComplete: (response: ChatResponse) => void,
    onError: (error: string) => void
  ): Promise<void> {
    const url = `${this.baseURL}/chat/stream`;
    
         const headers: Record<string, string> = {
       'Content-Type': 'application/json',
     };

     if (this.apiKey) {
       headers['Authorization'] = `Bearer ${this.apiKey}`;
     }

     if (this.session) {
       headers['X-Session-ID'] = this.session.sessionId;
     }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              // Stream complete
              return;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed.type === 'chunk') {
                onChunk(parsed.content);
              } else if (parsed.type === 'complete') {
                onComplete(parsed.response);
              }
            } catch (e) {
              console.warn('Failed to parse stream data:', e);
            }
          }
        }
      }
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Stream failed');
    }
  }

  // Document management endpoints
  async saveDocument(request: DocumentSaveRequest): Promise<APIResponse<DocumentSaveResponse>> {
    return this.request<DocumentSaveResponse>('/documents', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getDocument(documentId: string): Promise<APIResponse<{ content: string; metadata: any }>> {
    return this.request<{ content: string; metadata: any }>(`/documents/${documentId}`);
  }

  async updateDocument(
    documentId: string,
    request: DocumentSaveRequest
  ): Promise<APIResponse<DocumentSaveResponse>> {
    return this.request<DocumentSaveResponse>(`/documents/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify(request),
    });
  }

  async deleteDocument(documentId: string): Promise<APIResponse<void>> {
    return this.request<void>(`/documents/${documentId}`, {
      method: 'DELETE',
    });
  }

  // User session management
  async createSession(userId?: string): Promise<APIResponse<UserSession>> {
    const response = await this.request<UserSession>('/sessions', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    });

    if (response.success && response.data) {
      this.session = response.data;
    }

    return response;
  }

  async validateSession(): Promise<APIResponse<UserSession>> {
    if (!this.session) {
      return { success: false, error: 'No active session' };
    }

    const response = await this.request<UserSession>('/sessions/validate');
    
    if (response.success && response.data) {
      this.session = response.data;
    } else {
      this.session = null;
    }

    return response;
  }

  async endSession(): Promise<APIResponse<void>> {
    if (!this.session) {
      return { success: false, error: 'No active session' };
    }

    const response = await this.request<void>('/sessions', {
      method: 'DELETE',
    });

    if (response.success) {
      this.session = null;
    }

    return response;
  }

  // Health check
  async healthCheck(): Promise<APIResponse<{ status: string; timestamp: string }>> {
    return this.request<{ status: string; timestamp: string }>('/health');
  }

  // Configuration
  setBaseURL(url: string): void {
    this.baseURL = url;
  }

  setAPIKey(key: string): void {
    this.apiKey = key;
  }

  getSession(): UserSession | null {
    return this.session;
  }

  isConnected(): boolean {
    return this.session !== null;
  }
}

// Create singleton instance
const apiService = new APIService();

export default apiService;

// Convenience functions for common operations
export const sendChatMessage = (request: ChatRequest): Promise<APIResponse<ChatResponse>> => {
  return apiService.sendChatMessage(request);
};

export const saveDocument = (request: DocumentSaveRequest): Promise<APIResponse<DocumentSaveResponse>> => {
  return apiService.saveDocument(request);
};

export const getDocument = (documentId: string): Promise<APIResponse<{ content: string; metadata: any }>> => {
  return apiService.getDocument(documentId);
};

export const healthCheck = (): Promise<APIResponse<{ status: string; timestamp: string }>> => {
  return apiService.healthCheck();
};
