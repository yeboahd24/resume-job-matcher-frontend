import { JobType, ExperienceLevel, UploadStatus } from '../types/enums';

// Mock data for job listings
export const mockQuery = {
  jobs: [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      salary: { min: 120000, max: 160000 },
      jobType: JobType.FULL_TIME as const,
      matchScore: 92,
      datePosted: new Date('2024-01-15'),
      isRemote: false,
      experienceLevel: ExperienceLevel.SENIOR as const,
      description: 'We are looking for a senior frontend developer with expertise in React, TypeScript, and modern web technologies.',
      skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML'],
      companyLogo: 'https://via.placeholder.com/64x64/4F46E5/FFFFFF?text=TC'
    },
    {
      id: '2', 
      title: 'React Developer',
      company: 'StartupXYZ',
      location: 'Remote',
      salary: { min: 80000, max: 120000 },
      jobType: JobType.FULL_TIME as const,
      matchScore: 88,
      datePosted: new Date('2024-01-12'),
      isRemote: true,
      experienceLevel: ExperienceLevel.MID as const,
      description: 'Join our fast-growing startup as a React developer. Work on cutting-edge projects with a talented team.',
      skills: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
      companyLogo: 'https://via.placeholder.com/64x64/10B981/FFFFFF?text=SX'
    },
    {
      id: '3',
      title: 'Frontend Engineer',
      company: 'Enterprise Solutions',
      location: 'New York, NY', 
      salary: { min: 95000, max: 130000 },
      jobType: JobType.CONTRACT as const,
      matchScore: 75,
      datePosted: new Date('2024-01-10'),
      isRemote: false,
      experienceLevel: ExperienceLevel.MID as const,
      description: 'Contract position for an experienced frontend engineer to work on enterprise-level applications.',
      skills: ['Vue.js', 'JavaScript', 'CSS', 'REST APIs'],
      companyLogo: 'https://via.placeholder.com/64x64/F59E0B/FFFFFF?text=ES'
    }
  ],
  totalJobs: 156,
  currentPage: 1,
  totalPages: 16
};

// Mock data for user's saved jobs
export const mockStore = {
  savedJobs: ['1', '3'],
  searchHistory: [
    {
      id: 'search-1',
      query: 'React Developer',
      location: 'San Francisco',
      timestamp: new Date('2024-01-15'),
      resultCount: 45
    },
    {
      id: 'search-2', 
      query: 'Frontend Engineer',
      location: 'Remote',
      timestamp: new Date('2024-01-14'),
      resultCount: 32
    }
  ],
  uploadHistory: [
    {
      id: 'upload-1',
      filename: 'john_doe_resume.pdf',
      uploadDate: new Date('2024-01-15'),
      extractedSkills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'Node.js'],
      matchCount: 23
    }
  ],
  theme: 'light' as const
};

// Mock data for component props
export const mockRootProps = {
  uploadStatus: UploadStatus.IDLE as const,
  currentFile: null,
  uploadProgress: 0,
  filters: {
    location: '',
    salaryMin: 0,
    salaryMax: 200000,
    jobTypes: [] as JobType[],
    experienceLevel: null as ExperienceLevel | null,
    remoteOnly: false
  },
  sortBy: 'match-score' as const,
  searchQuery: '',
  selectedJobId: null as string | null
};