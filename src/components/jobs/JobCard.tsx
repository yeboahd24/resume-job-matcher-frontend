import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Stack,
  Chip,
  Avatar,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BusinessIcon from '@mui/icons-material/Business';
import { JobData } from '../../types/interfaces';
import { MatchScoreBadge } from '../common/MatchScoreBadge';
import { formatSalary, formatJobType, formatDatePosted } from '../../utils/formatters';

const StyledJobCard = styled(Card)(({ theme }) => ({
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[4],
  },
}));

const CompanyLogo = styled(Avatar)(({ theme }) => ({
  width: 48,
  height: 48,
  backgroundColor: theme.palette.grey[100],
  color: theme.palette.text.secondary,
}));

interface JobCardProps {
  job: JobData;
  isSaved: boolean;
  onSave: (jobId: string) => void;
  onView: (jobId: string) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isSaved,
  onSave,
  onView
}) => {
  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSave(job.id);
  };

  const handleCardClick = () => {
    onView(job.id);
  };

  return (
    <StyledJobCard onClick={handleCardClick}>
      <CardContent>
        <Stack spacing={2}>
          {/* Header with logo, title, and save button */}
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <CompanyLogo src={job.companyLogo} alt={job.company}>
              <BusinessIcon />
            </CompanyLogo>
            
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Typography variant="h6" noWrap>
                    {job.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {job.company}
                  </Typography>
                </Box>
                
                <Stack direction="row" spacing={1} alignItems="center">
                  <MatchScoreBadge score={job.matchScore} />
                  <IconButton
                    size="small"
                    onClick={handleSaveClick}
                    color={isSaved ? 'primary' : 'default'}
                  >
                    {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                  </IconButton>
                </Stack>
              </Stack>
            </Box>
          </Stack>

          {/* Job details */}
          <Stack spacing={1}>
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <Stack direction="row" spacing={0.5} alignItems="center">
                <LocationOnIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {job.location}
                </Typography>
              </Stack>
              
              {job.isRemote && (
                <Chip label="Remote" size="small" color="info" variant="outlined" />
              )}
            </Stack>

            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip 
                label={formatJobType(job.jobType)} 
                size="small" 
                variant="outlined" 
              />
              <Typography variant="body2" color="text.secondary">
                {formatSalary(job.salary.min, job.salary.max)}
              </Typography>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              Posted {formatDatePosted(job.datePosted)}
            </Typography>
          </Stack>

          {/* Skills */}
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {job.skills.slice(0, 3).map((skill) => (
              <Chip
                key={skill}
                label={skill}
                size="small"
                variant="filled"
                color="primary"
                sx={{ fontSize: '0.75rem' }}
              />
            ))}
            {job.skills.length > 3 && (
              <Chip
                label={`+${job.skills.length - 3} more`}
                size="small"
                variant="outlined"
                sx={{ fontSize: '0.75rem' }}
              />
            )}
          </Stack>

          {/* Action button */}
          <Button
            variant="outlined"
            fullWidth
            onClick={(e) => {
              e.stopPropagation();
              onView(job.id);
            }}
          >
            View Details
          </Button>
        </Stack>
      </CardContent>
    </StyledJobCard>
  );
};