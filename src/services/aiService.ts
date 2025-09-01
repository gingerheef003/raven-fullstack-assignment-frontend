// AI Service for handling chat requests and edit proposals

export interface AIRequest {
  message: string;
  selectedText?: string;
  documentContext?: string;
  documentTitle?: string;
}

export interface AIResponse {
  content: string;
  editProposal?: EditProposal;
  confidence: number;
  reasoning?: string;
}

export interface EditProposal {
  type: 'insert' | 'replace' | 'delete' | 'format';
  start: number;
  end: number;
  newText: string;
  description: string;
  confidence: number;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  status: 'sending' | 'sent' | 'error';
  editProposal?: EditProposal;
}

// Mock AI service - will be replaced with real API integration
export class AIService {
  private static instance: AIService;
  
  private constructor() {}
  
  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  async sendMessage(request: AIRequest): Promise<AIResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const { message, selectedText, documentContext } = request;
    
    // Mock AI responses based on message content
    const response = this.generateMockResponse(message, selectedText, documentContext);
    
    return response;
  }

  private generateMockResponse(message: string, selectedText?: string, _documentContext?: string): AIResponse {
    const lowerMessage = message.toLowerCase();
    
    // Handle different types of requests
    if (lowerMessage.includes('format') || lowerMessage.includes('style') || lowerMessage.includes('bold') || lowerMessage.includes('italic')) {
      return this.generateFormattingResponse(message, selectedText);
    } else if (lowerMessage.includes('add') || lowerMessage.includes('insert') || lowerMessage.includes('include')) {
      return this.generateInsertionResponse(message, selectedText);
    } else if (lowerMessage.includes('fix') || lowerMessage.includes('correct') || lowerMessage.includes('typo')) {
      return this.generateCorrectionResponse(message, selectedText);
    } else if (lowerMessage.includes('delete') || lowerMessage.includes('remove') || lowerMessage.includes('eliminate')) {
      return this.generateDeletionResponse(message, selectedText);
    } else if (lowerMessage.includes('explain') || lowerMessage.includes('what') || lowerMessage.includes('how')) {
      return this.generateExplanationResponse(message, selectedText);
    } else if (lowerMessage.includes('rewrite') || lowerMessage.includes('rephrase') || lowerMessage.includes('reword')) {
      return this.generateRewriteResponse(message, selectedText);
    } else {
      return this.generateGeneralResponse(message, selectedText);
    }
  }

  private generateFormattingResponse(_message: string, selectedText?: string): AIResponse {
    const formatType = Math.random() > 0.5 ? 'bold' : 'italic';
    const newText = formatType === 'bold' ? `**${selectedText}**` : `*${selectedText}*`;
    
    const editProposal: EditProposal = {
      type: 'format',
      start: 0,
      end: selectedText?.length || 0,
      newText: newText,
      description: `Apply ${formatType} formatting to the selected text`,
      confidence: 0.95
    };

    return {
      content: `I'll apply ${formatType} formatting to the selected text. This will make it stand out in the document.`,
      editProposal,
      confidence: 0.95,
      reasoning: `Applying ${formatType} formatting to improve readability and emphasis`
    };
  }

  private generateInsertionResponse(message: string, selectedText?: string): AIResponse {
    const newContent = this.extractInsertionContent(message);
    const editProposal: EditProposal = {
      type: 'insert',
      start: selectedText?.length || 0,
      end: selectedText?.length || 0,
      newText: newContent,
      description: `Insert new content: "${newContent}"`,
      confidence: 0.85
    };

    return {
      content: `I'll add the requested content to your document. Here's what I propose to insert.`,
      editProposal,
      confidence: 0.85,
      reasoning: 'Adding new content as requested by the user'
    };
  }

  private generateCorrectionResponse(_message: string, selectedText?: string): AIResponse {
    const correctedText = this.generateCorrectedText(selectedText || '');
    const editProposal: EditProposal = {
      type: 'replace',
      start: 0,
      end: selectedText?.length || 0,
      newText: correctedText,
      description: `Fix grammar and spelling: "${selectedText}" → "${correctedText}"`,
      confidence: 0.9
    };

    return {
      content: `I found some issues in the selected text. Here's the corrected version with improved grammar and spelling.`,
      editProposal,
      confidence: 0.9,
      reasoning: 'Fixing grammar, spelling, and formatting issues for better clarity'
    };
  }

  private generateDeletionResponse(_message: string, selectedText?: string): AIResponse {
    const editProposal: EditProposal = {
      type: 'delete',
      start: 0,
      end: selectedText?.length || 0,
      newText: '',
      description: `Remove the selected text: "${selectedText}"`,
      confidence: 0.8
    };

    return {
      content: `I'll remove the selected text from your document as requested.`,
      editProposal,
      confidence: 0.8,
      reasoning: 'Removing content as requested by the user'
    };
  }

  private generateRewriteResponse(_message: string, selectedText?: string): AIResponse {
    const rewrittenText = this.generateRewrittenText(selectedText || '');
    const editProposal: EditProposal = {
      type: 'replace',
      start: 0,
      end: selectedText?.length || 0,
      newText: rewrittenText,
      description: `Rewrite for clarity: "${selectedText}" → "${rewrittenText}"`,
      confidence: 0.75
    };

    return {
      content: `I'll rewrite the selected text to improve clarity and readability.`,
      editProposal,
      confidence: 0.75,
      reasoning: 'Rewriting content for better clarity and flow'
    };
  }

  private generateExplanationResponse(_message: string, _selectedText?: string): AIResponse {
    return {
      content: `I'll explain the selected content. This appears to be about control valve selection and sizing. The text discusses various valve types, their applications, and selection criteria for different industrial processes. Control valves are essential components in process control systems, regulating fluid flow, pressure, and temperature.`,
      confidence: 0.9,
      reasoning: 'Providing context and explanation for the selected content'
    };
  }

  private generateGeneralResponse(message: string, _selectedText?: string): AIResponse {
    return {
      content: `I understand you want to: "${message}". I can help you with editing, formatting, or explaining the document content. Please let me know what specific changes you'd like me to make, such as formatting text, fixing typos, adding content, or rewriting sections.`,
      confidence: 0.7,
      reasoning: 'General response for unclear or unspecific requests'
    };
  }

  private extractInsertionContent(message: string): string {
    // More sophisticated extraction
    const addMatch = message.match(/add\s+(.+)/i);
    const insertMatch = message.match(/insert\s+(.+)/i);
    const includeMatch = message.match(/include\s+(.+)/i);
    
    if (addMatch) return addMatch[1];
    if (insertMatch) return insertMatch[1];
    if (includeMatch) return includeMatch[1];
    
    // Fallback content based on message
    if (message.toLowerCase().includes('example')) return 'Here is an example:';
    if (message.toLowerCase().includes('note')) return '**Note:** ';
    if (message.toLowerCase().includes('important')) return '**Important:** ';
    
    return 'Additional content';
  }

  private generateCorrectedText(text: string): string {
    // More comprehensive corrections
    return text
      .replace(/\bteh\b/g, 'the')
      .replace(/\brecieve\b/g, 'receive')
      .replace(/\boccured\b/g, 'occurred')
      .replace(/\bseperate\b/g, 'separate')
      .replace(/\bdefinately\b/g, 'definitely')
      .replace(/\baccomodate\b/g, 'accommodate')
      .replace(/\bbegining\b/g, 'beginning')
      .replace(/\boccassion\b/g, 'occasion')
      .replace(/\bpriviledge\b/g, 'privilege')
      .replace(/\bmaintainance\b/g, 'maintenance');
  }

  private generateRewrittenText(text: string): string {
    // Simple rewriting for clarity
    return text
      .replace(/utilize/g, 'use')
      .replace(/implement/g, 'use')
      .replace(/subsequent to/g, 'after')
      .replace(/in the event that/g, 'if')
      .replace(/due to the fact that/g, 'because')
      .replace(/at this point in time/g, 'now')
      .replace(/in order to/g, 'to');
  }

  // Validate edit proposal safety
  validateEditProposal(proposal: EditProposal, documentContent: string): boolean {
    // Basic safety checks
    if (proposal.start < 0 || proposal.end > documentContent.length) {
      return false;
    }
    
    if (proposal.start > proposal.end) {
      return false;
    }
    
    // Check for potentially dangerous content
    const dangerousPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi
    ];
    
    return !dangerousPatterns.some(pattern => pattern.test(proposal.newText));
  }
}

export default AIService.getInstance();
