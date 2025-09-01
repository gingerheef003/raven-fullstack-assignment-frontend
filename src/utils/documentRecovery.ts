// Document recovery and version management utilities

export interface DocumentVersion {
  id: string;
  content: string;
  timestamp: Date;
  description: string;
  isAutoSave: boolean;
}

export interface RecoveryOptions {
  maxVersions?: number;
  autoSaveInterval?: number;
  enableRecovery?: boolean;
}

const DEFAULT_OPTIONS: RecoveryOptions = {
  maxVersions: 10,
  autoSaveInterval: 30000, // 30 seconds
  enableRecovery: true,
};

export class DocumentRecovery {
  private static instance: DocumentRecovery;
  private versions: DocumentVersion[] = [];
  private options: RecoveryOptions;

  private constructor(options: RecoveryOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.loadVersions();
  }

  static getInstance(options?: RecoveryOptions): DocumentRecovery {
    if (!DocumentRecovery.instance) {
      DocumentRecovery.instance = new DocumentRecovery(options);
    }
    return DocumentRecovery.instance;
  }

  // Save a new version
  saveVersion(content: string, description: string, isAutoSave: boolean = false): void {
    if (!this.options.enableRecovery) return;

    const version: DocumentVersion = {
      id: this.generateId(),
      content,
      timestamp: new Date(),
      description,
      isAutoSave,
    };

    this.versions.push(version);

    // Keep only the latest versions
    if (this.versions.length > this.options.maxVersions!) {
      this.versions = this.versions.slice(-this.options.maxVersions!);
    }

    this.saveVersions();
  }

  // Get all versions
  getVersions(): DocumentVersion[] {
    return [...this.versions].reverse(); // Most recent first
  }

  // Get a specific version by ID
  getVersion(id: string): DocumentVersion | null {
    return this.versions.find(v => v.id === id) || null;
  }

  // Get the latest version
  getLatestVersion(): DocumentVersion | null {
    return this.versions.length > 0 ? this.versions[this.versions.length - 1] : null;
  }

  // Restore a version
  restoreVersion(id: string): string | null {
    const version = this.getVersion(id);
    if (version) {
      // Create a new version for the restoration
      this.saveVersion(version.content, `Restored from ${version.description}`, false);
      return version.content;
    }
    return null;
  }

  // Clear all versions
  clearVersions(): void {
    this.versions = [];
    this.saveVersions();
  }

  // Get recovery statistics
  getStats(): { totalVersions: number; lastBackup: Date | null; autoSaveCount: number } {
    const autoSaveCount = this.versions.filter(v => v.isAutoSave).length;
    const lastBackup = this.versions.length > 0 ? this.versions[this.versions.length - 1].timestamp : null;

    return {
      totalVersions: this.versions.length,
      lastBackup: lastBackup ? new Date(lastBackup) : null,
      autoSaveCount,
    };
  }

  // Check if recovery is available
  hasRecoveryData(): boolean {
    return this.versions.length > 0;
  }

  // Export versions as JSON
  exportVersions(): string {
    return JSON.stringify(this.versions, null, 2);
  }

  // Import versions from JSON
  importVersions(jsonData: string): boolean {
    try {
      const importedVersions = JSON.parse(jsonData) as DocumentVersion[];
      
      // Validate the imported data
      if (!Array.isArray(importedVersions)) {
        throw new Error('Invalid format: expected array');
      }

      // Convert string timestamps back to Date objects
      const validatedVersions = importedVersions.map(v => ({
        ...v,
        timestamp: new Date(v.timestamp),
      }));

      this.versions = validatedVersions;
      this.saveVersions();
      return true;
    } catch (error) {
      console.error('Failed to import versions:', error);
      return false;
    }
  }

  // Private methods
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private saveVersions(): void {
    try {
      localStorage.setItem('document-versions', JSON.stringify(this.versions));
    } catch (error) {
      console.error('Failed to save versions:', error);
    }
  }

  private loadVersions(): void {
    try {
      const saved = localStorage.getItem('document-versions');
      if (saved) {
        const parsed = JSON.parse(saved) as DocumentVersion[];
        // Convert string timestamps back to Date objects
        this.versions = parsed.map(v => ({
          ...v,
          timestamp: new Date(v.timestamp),
        }));
      }
    } catch (error) {
      console.error('Failed to load versions:', error);
      this.versions = [];
    }
  }
}

// Convenience functions
export const saveDocumentVersion = (content: string, description: string, isAutoSave: boolean = false): void => {
  DocumentRecovery.getInstance().saveVersion(content, description, isAutoSave);
};

export const getDocumentVersions = (): DocumentVersion[] => {
  return DocumentRecovery.getInstance().getVersions();
};

export const restoreDocumentVersion = (id: string): string | null => {
  return DocumentRecovery.getInstance().restoreVersion(id);
};

export const getRecoveryStats = () => {
  return DocumentRecovery.getInstance().getStats();
};
