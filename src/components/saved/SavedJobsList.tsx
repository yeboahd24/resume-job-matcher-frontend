import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import HistoryIcon from '@mui/icons-material/History';
import { JobData, SearchHistoryItem, UploadHistoryItem } from '../../types/interfaces';
import { JobCard } from '../jobs/JobCard';
import { formatDatePosted } from '../../utils/formatters';

interface SavedJobsListProps {
  savedJobs: JobData[];
  searchHistory: SearchHistoryItem[];
  uploadHistory: UploadHistoryItem[];
  onJobView: (jobId: string) => void;
  onJobRemove: (jobId: string) => void;
  onClearHistory: () => void;
}

export const SavedJobsList: React.FC<SavedJobsListProps> = ({
  savedJobs,
  searchHistory,
  uploadHistory,
  onJobView,
  onJobRemove,
  onClearHistory
}) => {
  return (
    <Stack spacing={3}>
      {/* Saved Jobs */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Saved Jobs ({savedJobs.length})
          </Typography>
          
          {savedJobs.length === 0 ? (
            <Alert severity="info">
              No saved jobs yet. Save jobs from the search results to see them here.
            </Alert>
          ) : (
            <Stack spacing={2}>
              {savedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={true}
                  onSave={onJobRemove}
                  onView={onJobView}
                />
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      {/* Search History */}
      <Card>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6">
              Search History
            </Typography>
            {searchHistory.length > 0 && (
              <IconButton onClick={onClearHistory} size="small">
                <DeleteIcon />
              </IconButton>
            )}
          </Stack>
          
          {searchHistory.length === 0 ? (
            <Alert severity="info">
              No search history yet.
            </Alert>
          ) : (
            <List>
              {searchHistory.map((search, index) => (
                <React.Fragment key={search.id}>
                  <ListItem>
                    <HistoryIcon sx={{ mr: 2, color: 'action.active' }} />
                    <ListItemText
                      primary={search.query}
                      secondary={
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="caption">
                            {search.location}
                          </Typography>
                          <Typography variant="caption">•</Typography>
                          <Typography variant="caption">
                            {formatDatePosted(search.timestamp)}
                          </Typography>
                        </Stack>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Chip
                        label={`${search.resultCount} results`}
                        size="small"
                        variant="outlined"
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < searchHistory.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>

      {/* Upload History */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Upload History
          </Typography>
          
          {uploadHistory.length === 0 ? (
            <Alert severity="info">
              No upload history yet.
            </Alert>
          ) : (
            <List>
              {uploadHistory.map((upload, index) => (
                <React.Fragment key={upload.id}>
                  <ListItem>
                    <ListItemText
                      primary={upload.filename}
                      secondary={
                        <Stack spacing={1}>
                          <Typography variant="caption">
                            Uploaded {formatDatePosted(upload.uploadDate)}
                          </Typography>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap">
                            {upload.extractedSkills.slice(0, 3).map((skill) => (
                              <Chip
                                key={skill}
                                label={skill}
                                size="small"
                                variant="outlined"
                              />
                            ))}
                            {upload.extractedSkills.length > 3 && (
                              <Chip
                                label={`+${upload.extractedSkills.length - 3} more`}
                                size="small"
                                variant="outlined"
                              />
                            )}
                          </Stack>
                        </Stack>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Chip
                        label={`${upload.matchCount} matches`}
                        size="small"
                        color="primary"
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < uploadHistory.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Stack>
  );
};