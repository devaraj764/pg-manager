
/**
 * App versioning utilities
 */

// Application version information
export const APP_VERSION = {
  version: '1.0.0',
  buildId: `pgm_${Math.random().toString(36).substring(2, 10)}`,
  buildDate: new Date().toISOString(),
  environment: process.env.NODE_ENV || 'development',
  commitHash: '7f8e921' // Sample commit hash
};

// Version display utilities
export const formatVersion = (version: string): string => {
  return `v${version}`;
};

// Format build date
export const formatBuildDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleString();
};

// Get application version info
export const getVersionInfo = () => {
  return {
    version: APP_VERSION.version,
    buildDate: APP_VERSION.buildDate,
    environment: APP_VERSION.environment
  };
};

// Get simplified version string
export const getVersionString = (): string => {
  return APP_VERSION.version;
};

// Get current environment
export const getEnvironment = (): 'development' | 'staging' | 'production' => {
  const env = process.env.NODE_ENV;
  if (env === 'production') return 'production';
  if (env === 'staging') return 'staging';
  return 'development';
};

// Check if app version is outdated
export const isVersionOutdated = (currentVersion: string, latestVersion: string): boolean => {
  const current = currentVersion.split('.').map(Number);
  const latest = latestVersion.split('.').map(Number);
  
  for (let i = 0; i < 3; i++) {
    if (latest[i] > current[i]) return true;
    if (latest[i] < current[i]) return false;
  }
  
  return false;
};

// Define the ChangelogEntry interface for tracking release notes
export interface ChangelogEntry {
  version: string;
  date: string;
  changes: {
    type: 'feature' | 'improvement' | 'bugfix' | 'security' | 'performance' | 'other';
    description: string;
  }[];
}

// Sample changelog data
const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.0.0',
    date: '2025-04-10',
    changes: [
      {
        type: 'feature',
        description: 'Initial production release with core PG management functionality'
      },
      {
        type: 'security',
        description: 'Enhanced security headers and access controls'
      },
      {
        type: 'performance',
        description: 'Optimized database queries and component rendering'
      }
    ]
  },
  {
    version: '0.9.5',
    date: '2025-03-25',
    changes: [
      {
        type: 'feature',
        description: 'Added tenant fee management system'
      },
      {
        type: 'bugfix',
        description: 'Fixed room assignment issues in shared accommodations'
      },
      {
        type: 'improvement',
        description: 'Enhanced mobile responsiveness across all modules'
      }
    ]
  }
];

// Get all release notes
export const getAllReleaseNotes = (): ChangelogEntry[] => {
  return CHANGELOG;
};

// Check for updates (simulated API call)
export const checkForUpdates = async (): Promise<{ hasUpdate: boolean; latestVersion?: string }> => {
  // In a real application, this would make an API call to check for updates
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulating a newer version is available
      const latestVersion = '1.1.0';
      const hasUpdate = isVersionOutdated(APP_VERSION.version, latestVersion);
      resolve({ hasUpdate, latestVersion: hasUpdate ? latestVersion : undefined });
    }, 500);
  });
};
