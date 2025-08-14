import React from 'react';
import {
  Stack,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Box,
  Alert
} from '@mui/material';
import { JobData } from '../../types/interfaces';
import { JobCard } from './JobCard';
import { SortOption } from '../../types/enums';

interface JobsListProps {
  jobs: JobData[];
  totalJobs: number;
  currentPage: number;
  totalPages: number;
  sortBy: string;
  savedJobs: string[];
  loading?: boolean;
  onJobSave: (jobId: string) => void;
  onJobView: (jobId: string) => void;
  onSortChange: (sortBy: string) => void;
  onPageChange: (page: number) => void;
}

export const JobsList: React.FC<JobsListProps> = ({
  jobs,
  totalJobs,
  currentPage,
  totalPages,
  sortBy,
  savedJobs,
  loading = false,
  onJobSave,
  onJobView,
  onSortChange,
  onPageChange
}) => {
  const getSortLabel = (option: string) => {
    switch (option) {
      case SortOption.MATCH_SCORE:
        return 'Best Match';
      case SortOption.SALARY_HIGH:
        return 'Salary: High to Low';
      case SortOption.SALARY_LOW:
        return 'Salary: Low to High';
      case SortOption.DATE_POSTED:
        return 'Most Recent';
      default:
        return 'Best Match';
    }
  };

  if (jobs.length === 0 && !loading) {
    return (
      <Alert severity="info">
        No jobs found matching your criteria. Try adjusting your filters.
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      {/* Results Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap">
        <Typography variant="h6">
          {totalJobs.toLocaleString()} jobs found
        </Typography>
        
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Sort by</InputLabel>
          <Select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            label="Sort by"
          >
            {Object.values(SortOption).map((option) => (
              <MenuItem key={option} value={option}>
                {getSortLabel(option)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      {/* Jobs Grid */}
      <Stack spacing={2}>
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onSave={onJobSave}
            onView={onJobView}
          />
        ))}
      </Stack>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => onPageChange(page)}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Stack>
  );
};