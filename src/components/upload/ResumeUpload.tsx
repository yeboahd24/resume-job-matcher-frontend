import React, { useState, useCallback } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  LinearProgress,
  Alert,
  Stack,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { UploadStatus } from '../../types/enums';

const UploadArea = styled(Card)(({ theme }) => ({
  border: `2px dashed ${theme.palette.grey[300]}`,
  borderRadius: (theme.shape.borderRadius as number) * 2,
  padding: theme.spacing(4),
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.grey[50],
  },
  '&.dragover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.primary.light + '10',
  },
}));

const HiddenInput = styled('input')({
  display: 'none',
});

interface ResumeUploadProps {
  onUpload: (file: File) => void;
  uploadStatus: UploadStatus;
  progress: number;
  error?: string;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({
  onUpload,
  uploadStatus,
  progress,
  error
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, []);

  const handleFileSelect = (file: File) => {
    const allowedTypes = ['application/pdf', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      return;
    }
    onUpload(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const isUploading = uploadStatus === UploadStatus.UPLOADING || uploadStatus === UploadStatus.PROCESSING;

  return (
    <Stack spacing={2}>
      <UploadArea
        className={isDragOver ? 'dragover' : ''}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        elevation={0}
      >
        <CardContent>
          <Stack spacing={2} alignItems="center">
            <CloudUploadIcon 
              sx={{ 
                fontSize: 48, 
                color: 'primary.main',
                opacity: isUploading ? 0.5 : 1 
              }} 
            />
            <Typography variant="h6" color="text.primary">
              {isUploading ? 'Processing your resume...' : 'Drag and drop your resume here'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              or
            </Typography>
            <HiddenInput
              accept=".pdf,.txt"
              id="resume-upload"
              type="file"
              onChange={handleFileInputChange}
              disabled={isUploading}
            />
            <label htmlFor="resume-upload">
              <Button
                variant="contained"
                component="span"
                disabled={isUploading}
                sx={{ minWidth: 140 }}
              >
                Browse Files
              </Button>
            </label>
            <Typography variant="caption" color="text.secondary">
              Supports PDF and Text files
            </Typography>
          </Stack>
        </CardContent>
      </UploadArea>

      {isUploading && (
        <Box>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{ mb: 1 }}
          />
          <Typography variant="body2" color="text.secondary" align="center">
            {uploadStatus === UploadStatus.UPLOADING && 'Uploading...'}
            {uploadStatus === UploadStatus.PROCESSING && 'Extracting skills and matching jobs...'}
          </Typography>
        </Box>
      )}

      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {uploadStatus === UploadStatus.SUCCESS && (
        <Alert severity="success">
          Resume uploaded successfully! Found matching jobs below.
        </Alert>
      )}
    </Stack>
  );
};