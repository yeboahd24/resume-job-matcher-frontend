import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  IconButton,
  Stack,
  Chip,
  Avatar,
  Box,
  Divider
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import LaunchIcon from '@mui/icons-material/Launch';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { JobData } from '../../types/interfaces';
import { MatchScoreBadge } from '../common/MatchScoreBadge';
import { formatSalary, formatJobType, formatExperienceLevel, formatDatePosted } from '../../utils/formatters';

interface JobDetailsModalProps {
  job: JobData | null;
  open: boolean;
  isSaved: boolean;
  onClose: () => void;
  onSave: (jobId: string) => void;
  onApply: (jobId: string) => void;
}

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  job,
  open,
  isSaved,
  onClose,
  onSave,
  onApply
}) => {
  if (!job) return null;

  const handleSave = () => {
    onSave(job.id);
  };

  const handleApply = () => {
    onApply(job.id);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { maxHeight: '90vh' }
      }}
    >
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Job Details</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3}>
          {/* Job Header */}
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Avatar
              src={job.companyLogo}
              alt={job.company}
              sx={{ width: 64, height: 64 }}
            >
              <BusinessIcon />
            </Avatar>
            
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h5" gutterBottom>
                {job.title}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {job.company}
              </Typography>
              
              <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <LocationOnIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {job.location}
                  </Typography>
                </Stack>
                
                <MatchScoreBadge score={job.matchScore} />
                
                {job.isRemote && (
                  <Chip label="Remote" size="small" color="info" />
                )}
              </Stack>
            </Box>
          </Stack>

          <Divider />

          {/* Job Info */}
          <Stack spacing={2}>
            <Typography variant="h6">Job Information</Typography>
            
            <Stack direction="row" spacing={4} flexWrap="wrap">
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Job Type
                </Typography>
                <Typography variant="body1">
                  {formatJobType(job.jobType)}
                </Typography>
              </Box>
              
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Experience Level
                </Typography>
                <Typography variant="body1">
                  {formatExperienceLevel(job.experienceLevel)}
                </Typography>
              </Box>
              
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Salary Range
                </Typography>
                <Typography variant="body1">
                  {formatSalary(job.salary.min, job.salary.max)}
                </Typography>
              </Box>
              
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Posted
                </Typography>
                <Typography variant="body1">
                  {formatDatePosted(job.datePosted)}
                </Typography>
              </Box>
            </Stack>
          </Stack>

          <Divider />

          {/* Required Skills */}
          <Stack spacing={2}>
            <Typography variant="h6">Required Skills</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {job.skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  variant="filled"
                  color="primary"
                />
              ))}
            </Stack>
          </Stack>

          <Divider />

          {/* Job Description */}
          <Stack spacing={2}>
            <Typography variant="h6">Job Description</Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
              {job.description}
            </Typography>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} width="100%">
          <Button
            variant="outlined"
            startIcon={isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
            onClick={handleSave}
            color={isSaved ? 'primary' : 'inherit'}
          >
            {isSaved ? 'Saved' : 'Save Job'}
          </Button>
          
          <Button
            variant="contained"
            endIcon={<LaunchIcon />}
            onClick={handleApply}
            sx={{ flexGrow: 1 }}
          >
            Apply Now
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};