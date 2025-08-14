import { JobType, ExperienceLevel, UploadStatus } from './enums';

// Props types (data passed to components)
export interface JobData {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: {
    min: number;
    max: number;
  };
  jobType: JobType;
  matchScore: number;
  datePosted: Date;
  isRemote: boolean;
  experienceLevel: ExperienceLevel;
  description: string;
  skills: string[];
  companyLogo: string;
}

export interface FilterState {
  location: string;
  salaryMin: number;
  salaryMax: number;
  jobTypes: JobType[];
  experienceLevel: ExperienceLevel | null;
  remoteOnly: boolean;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  location: string;
  timestamp: Date;
  resultCount: number;
}

export interface UploadHistoryItem {
  id: string;
  filename: string;
  uploadDate: Date;
  extractedSkills: string[];
  matchCount: number;
}

// Store types (global state data)
export interface AppState {
  savedJobs: string[];
  searchHistory: SearchHistoryItem[];
  uploadHistory: UploadHistoryItem[];
  theme: 'light' | 'dark';
}

export interface UploadState {
  status: UploadStatus;
  currentFile: File | null;
  progress: number;
  error: string | null;
}

// Query types (API response data)
export interface JobsResponse {
  jobs: JobData[];
  totalJobs: number;
  currentPage: number;
  totalPages: number;
}

export interface JobDetailsResponse {
  job: JobData;
  similarJobs: JobData[];
}

export interface UploadResponse {
  extractedSkills: string[];
  matchedJobs: JobData[];
  processingTime: number;
}