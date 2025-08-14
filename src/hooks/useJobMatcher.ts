import { useState, useCallback } from 'react';
import { JobData, FilterState, SearchHistoryItem, UploadHistoryItem } from '../types/interfaces';
import { UploadStatus, SortOption } from '../types/enums';
import { mockQuery, mockStore } from '../data/resumeJobMatcherMockData';

export const useJobMatcher = () => {
  // Upload state
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>(UploadStatus.IDLE);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [currentFile, setCurrentFile] = useState<File | null>(null);

  // Jobs state
  const [jobs, setJobs] = useState<JobData[]>(mockQuery.jobs);
  const [totalJobs] = useState(mockQuery.totalJobs);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(mockQuery.totalPages);

  // Search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    location: '',
    salaryMin: 0,
    salaryMax: 200000,
    jobTypes: [],
    experienceLevel: null,
    remoteOnly: false
  });
  const [sortBy, setSortBy] = useState<string>(SortOption.MATCH_SCORE);

  // User data
  const [savedJobs, setSavedJobs] = useState<string[]>(mockStore.savedJobs);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>(mockStore.searchHistory);
  const [uploadHistory, setUploadHistory] = useState<UploadHistoryItem[]>(mockStore.uploadHistory);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Selected job for modal
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  // Upload handlers
  const handleUpload = useCallback(async (file: File) => {
    setCurrentFile(file);
    setUploadStatus(UploadStatus.UPLOADING);
    setUploadProgress(0);
    setUploadError(null);

    try {
      // Simulate upload progress
      for (let i = 0; i <= 50; i += 10) {
        setUploadProgress(i);
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      setUploadStatus(UploadStatus.PROCESSING);
      
      // Simulate processing
      for (let i = 50; i <= 100; i += 10) {
        setUploadProgress(i);
        await new Promise(resolve => setTimeout(resolve, 300));
      }

      // Add to upload history
      const newUpload: UploadHistoryItem = {
        id: `upload-${Date.now()}`,
        filename: file.name,
        uploadDate: new Date(),
        extractedSkills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'Node.js'],
        matchCount: jobs.length
      };
      setUploadHistory(prev => [newUpload, ...prev]);

      setUploadStatus(UploadStatus.SUCCESS);
    } catch (error) {
      setUploadStatus(UploadStatus.ERROR);
      setUploadError('Failed to upload resume. Please try again.');
    }
  }, [jobs.length]);

  // Job handlers
  const handleJobSave = useCallback((jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  }, []);

  const handleJobView = useCallback((jobId: string) => {
    setSelectedJobId(jobId);
  }, []);

  const handleJobApply = useCallback((jobId: string) => {
    // Simulate opening external application link
    window.open(`https://example.com/apply/${jobId}`, '_blank');
  }, []);

  // Search and filter handlers
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    // In real app, this would trigger API call
  }, []);

  const handleFiltersChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    // In real app, this would trigger API call
  }, []);

  const handleSortChange = useCallback((newSortBy: string) => {
    setSortBy(newSortBy);
    // In real app, this would trigger API call with new sort
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    // In real app, this would trigger API call for new page
  }, []);

  // Export handlers
  const handleExportPDF = useCallback(() => {
    // Simulate PDF export
    console.log('Exporting jobs as PDF...');
  }, []);

  const handleExportCSV = useCallback(() => {
    // Simulate CSV export
    console.log('Exporting jobs as CSV...');
  }, []);

  // History handlers
  const handleClearHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  // Theme toggle
  const handleThemeToggle = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  // Get selected job
  const selectedJob = selectedJobId ? jobs.find(job => job.id === selectedJobId) || null : null;
  const savedJobsData = jobs.filter(job => savedJobs.includes(job.id));

  return {
    // Upload state
    uploadStatus,
    uploadProgress,
    uploadError,
    currentFile,
    handleUpload,

    // Jobs state
    jobs,
    totalJobs,
    currentPage,
    totalPages,
    selectedJob,
    savedJobsData,

    // Search and filters
    searchQuery,
    filters,
    sortBy,
    handleSearchChange,
    handleFiltersChange,
    handleSortChange,
    handlePageChange,

    // Job actions
    savedJobs,
    handleJobSave,
    handleJobView,
    handleJobApply,
    setSelectedJobId,

    // User data
    searchHistory,
    uploadHistory,
    handleClearHistory,

    // Export
    handleExportPDF,
    handleExportCSV,

    // Theme
    isDarkMode,
    handleThemeToggle
  };
};