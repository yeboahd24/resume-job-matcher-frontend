import React from 'react';
import { Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { formatMatchScore } from '../../utils/formatters';

const StyledMatchChip = styled(Chip)(({ theme }) => ({
  fontWeight: theme.typography.fontWeightBold,
  fontSize: '0.75rem',
  height: '24px',
  '&.high-match': {
    backgroundColor: theme.palette.success.main,
    color: theme.palette.success.contrastText,
  },
  '&.medium-match': {
    backgroundColor: theme.palette.warning.main,
    color: theme.palette.warning.contrastText,
  },
  '&.low-match': {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.error.contrastText,
  },
}));

interface MatchScoreBadgeProps {
  score: number;
}

export const MatchScoreBadge: React.FC<MatchScoreBadgeProps> = ({ score }) => {
  const getMatchLevel = (score: number) => {
    if (score >= 80) return 'high-match';
    if (score >= 60) return 'medium-match';
    return 'low-match';
  };

  return (
    <StyledMatchChip
      label={formatMatchScore(score)}
      className={getMatchLevel(score)}
      size="small"
    />
  );
};