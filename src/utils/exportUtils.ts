// Export utilities for different document formats

export interface ExportOptions {
  format: 'markdown' | 'html' | 'pdf' | 'txt';
  filename?: string;
  includeMetadata?: boolean;
}

export interface DocumentMetadata {
  title: string;
  lastModified: Date;
  totalChanges: number;
  wordCount: number;
  characterCount: number;
}

export class DocumentExporter {
  static async exportDocument(content: string, options: ExportOptions): Promise<void> {
    const metadata = this.generateMetadata(content);
    
    switch (options.format) {
      case 'markdown':
        await this.exportMarkdown(content, metadata, options);
        break;
      case 'html':
        await this.exportHTML(content, metadata, options);
        break;
      case 'pdf':
        await this.exportPDF(content, metadata, options);
        break;
      case 'txt':
        await this.exportText(content, metadata, options);
        break;
      default:
        throw new Error(`Unsupported export format: ${options.format}`);
    }
  }

  private static generateMetadata(content: string): DocumentMetadata {
    const words = content.trim().split(/\s+/).length;
    const characters = content.length;
    
    return {
      title: 'Control Valve Sourcebook',
      lastModified: new Date(),
      totalChanges: 0, // This would come from the document store
      wordCount: words,
      characterCount: characters,
    };
  }

  private static async exportMarkdown(content: string, metadata: DocumentMetadata, options: ExportOptions): Promise<void> {
    let exportContent = content;
    
    if (options.includeMetadata) {
      const metadataHeader = `---
title: ${metadata.title}
lastModified: ${metadata.lastModified.toISOString()}
wordCount: ${metadata.wordCount}
characterCount: ${metadata.characterCount}
---

`;
      exportContent = metadataHeader + content;
    }

    this.downloadFile(exportContent, options.filename || 'document.md', 'text/markdown');
  }

  private static async exportHTML(content: string, metadata: DocumentMetadata, options: ExportOptions): Promise<void> {
    // Convert markdown to HTML (simplified version)
    const htmlContent = this.markdownToHTML(content);
    
    let exportContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${metadata.title}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            color: #333;
        }
        h1, h2, h3, h4, h5, h6 {
            color: #2d3748;
            margin-top: 2rem;
            margin-bottom: 1rem;
        }
        h1 { font-size: 2.5rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem; }
        h2 { font-size: 2rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.3rem; }
        h3 { font-size: 1.5rem; }
        h4 { font-size: 1.25rem; }
        p { margin-bottom: 1rem; }
        code {
            background-color: #f7fafc;
            padding: 0.2rem 0.4rem;
            border-radius: 0.25rem;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 0.875rem;
        }
        pre {
            background-color: #f7fafc;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
            margin: 1rem 0;
        }
        pre code {
            background-color: transparent;
            padding: 0;
        }
        blockquote {
            border-left: 4px solid #4299e1;
            padding-left: 1rem;
            margin: 1rem 0;
            font-style: italic;
            color: #4a5568;
        }
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 1rem 0;
        }
        th, td {
            border: 1px solid #e2e8f0;
            padding: 0.5rem;
            text-align: left;
        }
        th {
            background-color: #f7fafc;
            font-weight: 600;
        }
        ul, ol {
            margin: 1rem 0;
            padding-left: 2rem;
        }
        li {
            margin-bottom: 0.5rem;
        }
        a {
            color: #3182ce;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        img {
            max-width: 100%;
            height: auto;
            border-radius: 0.5rem;
            margin: 1rem 0;
        }
        .metadata {
            background-color: #f7fafc;
            padding: 1rem;
            border-radius: 0.5rem;
            margin-bottom: 2rem;
            font-size: 0.875rem;
            color: #4a5568;
        }
        .metadata h2 {
            margin-top: 0;
            border-bottom: none;
            padding-bottom: 0;
        }
    </style>
</head>
<body>
`;

    if (options.includeMetadata) {
      exportContent += `
    <div class="metadata">
        <h2>Document Information</h2>
        <p><strong>Title:</strong> ${metadata.title}</p>
        <p><strong>Last Modified:</strong> ${metadata.lastModified.toLocaleString()}</p>
        <p><strong>Word Count:</strong> ${metadata.wordCount.toLocaleString()}</p>
        <p><strong>Character Count:</strong> ${metadata.characterCount.toLocaleString()}</p>
    </div>
`;
    }

    exportContent += `
    ${htmlContent}
</body>
</html>`;

    this.downloadFile(exportContent, options.filename || 'document.html', 'text/html');
  }

  private static async exportPDF(content: string, metadata: DocumentMetadata, options: ExportOptions): Promise<void> {
    // For PDF export, we'll use the browser's print functionality
    // This is a simplified approach - in a real app, you might use a library like jsPDF
    
    const htmlContent = this.markdownToHTML(content);
    const printWindow = window.open('', '_blank');
    
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${metadata.title}</title>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; }
                h1, h2, h3, h4, h5, h6 { color: #333; }
                @media print { body { margin: 2cm; } }
            </style>
        </head>
        <body>
            <h1>${metadata.title}</h1>
            ${options.includeMetadata ? `
            <div style="margin-bottom: 2rem; padding: 1rem; background: #f5f5f5; border-radius: 0.5rem;">
                <p><strong>Last Modified:</strong> ${metadata.lastModified.toLocaleString()}</p>
                <p><strong>Word Count:</strong> ${metadata.wordCount.toLocaleString()}</p>
                <p><strong>Character Count:</strong> ${metadata.characterCount.toLocaleString()}</p>
            </div>
            ` : ''}
            ${htmlContent}
        </body>
        </html>
      `);
      
      printWindow.document.close();
      printWindow.print();
    }
  }

  private static async exportText(content: string, metadata: DocumentMetadata, options: ExportOptions): Promise<void> {
    let exportContent = content;
    
    if (options.includeMetadata) {
      const metadataHeader = `${metadata.title}
Last Modified: ${metadata.lastModified.toLocaleString()}
Word Count: ${metadata.wordCount.toLocaleString()}
Character Count: ${metadata.characterCount.toLocaleString()}

${'='.repeat(50)}

`;
      exportContent = metadataHeader + content;
    }

    this.downloadFile(exportContent, options.filename || 'document.txt', 'text/plain');
  }

  private static markdownToHTML(markdown: string): string {
    // Simplified markdown to HTML conversion
    // In a real app, you might use a library like marked or remark
    
    let html = markdown
      // Headers
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      
      // Italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      
      // Code blocks
      .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
      
      // Inline code
      .replace(/`(.*?)`/g, '<code>$1</code>')
      
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      
      // Lists
      .replace(/^\* (.*$)/gim, '<li>$1</li>')
      .replace(/^\- (.*$)/gim, '<li>$1</li>')
      
      // Paragraphs
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(.+)$/gm, '<p>$1</p>');
    
    // Wrap lists
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    
    return html;
  }

  private static downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  static getSupportedFormats(): Array<{ value: string; label: string; description: string }> {
    return [
      {
        value: 'markdown',
        label: 'Markdown (.md)',
        description: 'Original markdown format with optional metadata'
      },
      {
        value: 'html',
        label: 'HTML (.html)',
        description: 'Web-ready HTML with styling'
      },
      {
        value: 'pdf',
        label: 'PDF (.pdf)',
        description: 'Print-friendly PDF format'
      },
      {
        value: 'txt',
        label: 'Plain Text (.txt)',
        description: 'Simple text format'
      }
    ];
  }
}

// Convenience functions
export const exportDocument = (content: string, options: ExportOptions): Promise<void> => {
  return DocumentExporter.exportDocument(content, options);
};

export const getSupportedFormats = () => {
  return DocumentExporter.getSupportedFormats();
};
