import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Autocomplete,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Stack,
  Box,
  Chip
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import { FilterState } from '../../types/interfaces';
import { JobType, ExperienceLevel } from '../../types/enums';
import { formatJobType, formatExperienceLevel } from '../../utils/formatters';

interface SearchFiltersProps {
  searchQuery: string;
  filters: FilterState;
  onSearchChange: (query: string) => void;
  onFiltersChange: (filters: FilterState) => void;
}

const locationOptions = [
  'San Francisco, CA',
  'New York, NY',
  'Los Angeles, CA',
  'Seattle, WA',
  'Austin, TX',
  'Boston, MA',
  'Chicago, IL',
  'Remote'
];

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  searchQuery,
  filters,
  onSearchChange,
  onFiltersChange
}) => {
  const handleFilterChange = (key: keyof FilterState, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleJobTypeChange = (jobType: JobType) => {
    const newJobTypes = filters.jobTypes.includes(jobType)
      ? filters.jobTypes.filter(type => type !== jobType)
      : [...filters.jobTypes, jobType];
    
    handleFilterChange('jobTypes', newJobTypes);
  };

  const formatSalaryValue = (value: number) => {
    return `$${(value / 1000).toFixed(0)}k`;
  };

  return (
    <Card>
      <CardContent>
        <Stack spacing={3}>
          {/* Search Input */}
          <TextField
            fullWidth
            placeholder="Search for jobs..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />
            }}
          />

          {/* Location Filter */}
          <Autocomplete
            options={locationOptions}
            value={filters.location || null}
            onChange={(_, value) => handleFilterChange('location', value || '')}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Location"
                placeholder="Select location"
              />
            )}
            freeSolo
          />

          {/* Salary Range */}
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Salary Range
            </Typography>
            <Slider
              value={[filters.salaryMin, filters.salaryMax]}
              onChange={(_, value) => {
                const [min, max] = value as number[];
                handleFilterChange('salaryMin', min);
                handleFilterChange('salaryMax', max);
              }}
              valueLabelDisplay="auto"
              valueLabelFormat={formatSalaryValue}
              min={0}
              max={300000}
              step={10000}
              marks={[
                { value: 0, label: '$0' },
                { value: 100000, label: '$100k' },
                { value: 200000, label: '$200k' },
                { value: 300000, label: '$300k+' }
              ]}
            />
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
              <Typography variant="caption">
                {formatSalaryValue(filters.salaryMin)}
              </Typography>
              <Typography variant="caption">
                {formatSalaryValue(filters.salaryMax)}
              </Typography>
            </Stack>
          </Box>

          {/* Job Types */}
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Job Type
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {Object.values(JobType).map((jobType) => (
                <Chip
                  key={jobType}
                  label={formatJobType(jobType)}
                  onClick={() => handleJobTypeChange(jobType)}
                  color={filters.jobTypes.includes(jobType) ? 'primary' : 'default'}
                  variant={filters.jobTypes.includes(jobType) ? 'filled' : 'outlined'}
                  clickable
                />
              ))}
            </Stack>
          </Box>

          {/* Experience Level */}
          <FormControl fullWidth>
            <InputLabel>Experience Level</InputLabel>
            <Select
              value={filters.experienceLevel || ''}
              onChange={(e) => handleFilterChange('experienceLevel', e.target.value || null)}
              label="Experience Level"
            >
              <MenuItem value="">All Levels</MenuItem>
              {Object.values(ExperienceLevel).map((level) => (
                <MenuItem key={level} value={level}>
                  {formatExperienceLevel(level)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Remote Only Toggle */}
          <FormControlLabel
            control={
              <Switch
                checked={filters.remoteOnly}
                onChange={(e) => handleFilterChange('remoteOnly', e.target.checked)}
              />
            }
            label="Remote jobs only"
          />
        </Stack>
      </CardContent>
    </Card>
  );
};