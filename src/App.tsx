import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Container, Stack, Box, Card, CardContent, Typography } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import theme from './theme/theme';
import { Navigation } from './components/layout/Navigation';
import { ResumeUpload } from './components/upload/ResumeUpload';
import { SearchFilters } from './components/search/SearchFilters';
import { JobsList } from './components/jobs/JobsList';
import { JobDetailsModal } from './components/jobs/JobDetailsModal';
import { SavedJobsList } from './components/saved/SavedJobsList';
import { ExportMenu } from './components/export/ExportMenu';
import { useJobMatcher } from './hooks/useJobMatcher';
import { SortOption } from './types/enums';

// Create themes
const createAppTheme = (isDark: boolean) => createTheme({
  ...theme,
  palette: {
    ...theme.palette,
    mode: isDark ? 'dark' : 'light',
    background: isDark ? {
      default: '#0f172a',
      paper: '#1e293b'
    } : {
      default: '#ffffff',
      paper: '#f8fafc'
    }
  }
});

function App() {
  const [currentView, setCurrentView] = useState<'search' | 'saved' | 'upload' | 'about'>('search');
  
  const {
    jobs,
    savedJobs,
    filters,
    uploadStatus,
    uploadProgress,
    uploadError,
    handleUpload,
    handleFiltersChange,
    handleJobSave,
    selectedJob,
    searchHistory,
    uploadHistory,
    handleClearHistory,
    searchQuery,
    handleSearchChange,
    handleJobApply,
    isDarkMode,
    handleThemeToggle,
    setSelectedJobId
  } = useJobMatcher();

  // Get selectedJobId from selectedJob
  const selectedJobId = selectedJob?.id || null;

  const handleJobView = (jobId: string) => {
    setSelectedJobId(jobId);
  };

  const handleCloseModal = () => {
    setSelectedJobId(null);
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'upload':
        return (
          <Stack spacing={3}>
            <ResumeUpload
              uploadStatus={uploadStatus}
              progress={uploadProgress}
              error={uploadError || undefined}
              onUpload={handleUpload}
            />
            {jobs.length > 0 && (
              <Box>
                <JobsList
                  jobs={jobs}
                  totalJobs={jobs.length}
                  currentPage={1}
                  totalPages={1}
                  sortBy={SortOption.MATCH_SCORE}
                  savedJobs={savedJobs}
                  onJobSave={handleJobSave}
                  onJobView={handleJobView}
                  onSortChange={() => {}}
                  onPageChange={() => {}}
                />
              </Box>
            )}
          </Stack>
        );
      
      case 'saved':
        return (
          <SavedJobsList
            savedJobs={jobs.filter(job => savedJobs.includes(job.id))}
            searchHistory={searchHistory}
            uploadHistory={uploadHistory}
            onJobView={handleJobView}
            onJobRemove={handleJobSave}
            onClearHistory={handleClearHistory}
          />
        );
      
      case 'about':
        return (
          <Stack spacing={3}>
            <Card>
              <CardContent>
                <Typography variant="h4" gutterBottom color="primary">
                  About Resume Job Matcher
                </Typography>
                <Typography variant="body1" paragraph>
                  Resume Job Matcher is an AI-powered application that helps you find the perfect job opportunities 
                  by analyzing your resume and matching it with relevant job postings.
                </Typography>
                
                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                  Features:
                </Typography>
                <Stack spacing={1} sx={{ ml: 2 }}>
                  <Typography variant="body2">- Upload and analyze your resume</Typography>
                  <Typography variant="body2">- AI-powered job matching with compatibility scores</Typography>
                  <Typography variant="body2">- Advanced search and filtering options</Typography>
                  <Typography variant="body2">- Save and manage your favorite job listings</Typography>
                  <Typography variant="body2">- Export job lists to PDF or CSV</Typography>
                  <Typography variant="body2">- Dark/Light theme support</Typography>
                </Stack>

                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                  How it works:
                </Typography>
                <Stack spacing={1} sx={{ ml: 2 }}>
                  <Typography variant="body2">1. Upload your resume (PDF or text format)</Typography>
                  <Typography variant="body2">2. Our AI extracts your skills and experience</Typography>
                  <Typography variant="body2">3. Browse matched jobs with compatibility scores</Typography>
                  <Typography variant="body2">4. Use filters to refine your search</Typography>
                  <Typography variant="body2">5. Save interesting positions for later review</Typography>
                </Stack>

                <Typography variant="body2" sx={{ mt: 3, fontStyle: 'italic' }}>
                  Built with React, TypeScript, and Material-UI for a modern, responsive experience.
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        );
      
      default:
        return (
          <Stack spacing={3}>
            <SearchFilters
              searchQuery={searchQuery}
              filters={filters}
              onSearchChange={handleSearchChange}
              onFiltersChange={handleFiltersChange}
            />
            <JobsList
              jobs={jobs}
              totalJobs={jobs.length}
              currentPage={1}
              totalPages={1}
              sortBy={SortOption.MATCH_SCORE}
              savedJobs={savedJobs}
              onJobSave={handleJobSave}
              onJobView={handleJobView}
              onSortChange={() => {}}
              onPageChange={() => {}}
            />
          </Stack>
        );
    }
  };

  const appTheme = createAppTheme(isDarkMode);

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navigation
          currentTab={currentView === 'upload' ? 0 : currentView === 'search' ? 1 : currentView === 'saved' ? 2 : currentView === 'about' ? 3 : 1}
          isDarkMode={isDarkMode}
          onTabChange={(tab: number) => {
            const views = ['upload', 'search', 'saved', 'about'];
            setCurrentView(views[tab] as 'search' | 'saved' | 'upload' | 'about');
          }}
          onThemeToggle={handleThemeToggle}
        />
        
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Stack spacing={3}>
            {/* Header */}
            <Box textAlign="center">
              <h1 style={{ 
                margin: 0, 
                color: isDarkMode ? '#ffffff' : '#1f2937',
                fontSize: '2.5rem',
                fontWeight: 'bold',
                marginBottom: '0.5rem'
              }}>
                Resume Job Matcher
              </h1>
              <p style={{ 
                margin: 0, 
                color: isDarkMode ? '#94a3b8' : '#6b7280',
                fontSize: '1.1rem'
              }}>
                Find your perfect job match with AI-powered resume analysis
              </p>
            </Box>

            {/* Export Menu */}
            <Box display="flex" justifyContent="flex-end">
              <ExportMenu
                onExportPDF={() => console.log('Export PDF')}
                onExportCSV={() => console.log('Export CSV')}
              />
            </Box>

            {/* Main Content */}
            {renderMainContent()}
          </Stack>
        </Container>

        {/* Job Details Modal */}
        {selectedJobId && selectedJob && (
          <JobDetailsModal
            job={selectedJob}
            open={!!selectedJobId}
            onClose={handleCloseModal}
            onSave={() => handleJobSave(selectedJobId)}
            onApply={() => handleJobApply(selectedJobId)}
            isSaved={savedJobs.includes(selectedJobId)}
          />
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;