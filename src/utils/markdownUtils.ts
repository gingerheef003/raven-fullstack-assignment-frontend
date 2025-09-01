// Utilities for handling Mathpix markdown features

export interface MathpixImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface MathpixTable {
  headers: string[];
  rows: string[][];
}

// Extract images from Mathpix markdown
export const extractImages = (content: string): MathpixImage[] => {
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  const images: MathpixImage[] = [];
  let match;

  while ((match = imageRegex.exec(content)) !== null) {
    images.push({
      alt: match[1] || '',
      src: match[2],
    });
  }

  return images;
};

// Extract LaTeX math expressions
export const extractMathExpressions = (content: string): string[] => {
  const mathRegex = /\$\$([^$]+)\$\$|\$([^$]+)\$/g;
  const expressions: string[] = [];
  let match;

  while ((match = mathRegex.exec(content)) !== null) {
    expressions.push(match[1] || match[2]);
  }

  return expressions;
};

// Preprocess Mathpix markdown content
export const preprocessMathpixMarkdown = (content: string): string => {
  let processed = content;

  // Handle Mathpix-specific LaTeX commands
  processed = processed.replace(/\\title\{([^}]+)\}/g, '# $1');
  processed = processed.replace(/\\section\*\{([^}]+)\}/g, '## $1');
  processed = processed.replace(/\\chapter\{([^}]+)\}/g, '## Chapter $1');
  
  // Handle figure environments
  processed = processed.replace(/\\begin\{figure\}([\s\S]*?)\\end\{figure\}/g, (_, content) => {
    const captionMatch = content.match(/\\caption\{([^}]+)\}/);
    const caption = captionMatch ? captionMatch[1] : '';
    return `![${caption}]()\n\n*${caption}*`;
  });

  // Handle table environments
  processed = processed.replace(/\\begin\{table\}([\s\S]*?)\\end\{table\}/g, (_, content) => {
    // Convert LaTeX table to markdown table
    return convertLatexTableToMarkdown(content);
  });

  // Handle footnotes
  processed = processed.replace(/\\footnote\{([^}]+)\}/g, '^[$1]');

  // Handle citations
  processed = processed.replace(/\\cite\{([^}]+)\}/g, '[$1]');

  return processed;
};

// Convert LaTeX table to markdown table
const convertLatexTableToMarkdown = (latexTable: string): string => {
  // This is a simplified conversion - in a real implementation,
  // you'd need more sophisticated parsing
  const rows = latexTable.split('\\\\');
  const markdownRows: string[] = [];

  rows.forEach((row, index) => {
    if (row.trim()) {
      const cells = row.split('&').map(cell => cell.trim().replace(/[{}]/g, ''));
      markdownRows.push(`| ${cells.join(' | ')} |`);
      
      // Add separator row after header
      if (index === 0) {
        const separator = cells.map(() => '| --- ').join('') + '|';
        markdownRows.push(separator);
      }
    }
  });

  return markdownRows.join('\n') + '\n';
};

// Clean up Mathpix markdown for better rendering
export const cleanMathpixMarkdown = (content: string): string => {
  let cleaned = content;

  // Remove LaTeX document structure
  cleaned = cleaned.replace(/\\documentclass\{[^}]+\}/g, '');
  cleaned = cleaned.replace(/\\begin\{document\}/g, '');
  cleaned = cleaned.replace(/\\end\{document\}/g, '');

  // Handle special characters
  cleaned = cleaned.replace(/\\&/g, '&');
  cleaned = cleaned.replace(/\\%/g, '%');
  cleaned = cleaned.replace(/\\#/g, '#');
  cleaned = cleaned.replace(/\\_/g, '_');
  cleaned = cleaned.replace(/\\\*/g, '*');

  // Handle line breaks
  cleaned = cleaned.replace(/\\\\/g, '\n');

  return cleaned;
};

// Get document sections for navigation
export const getDocumentSections = (content: string): Array<{title: string, level: number, id: string}> => {
  const lines = content.split('\n');
  const sections: Array<{title: string, level: number, id: string}> = [];

  lines.forEach(line => {
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const title = headingMatch[2].trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      sections.push({ title, level, id });
    }
  });

  return sections;
};
