import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Tabs,
  Tab,
  Stack,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import WorkIcon from '@mui/icons-material/Work';
import UploadIcon from '@mui/icons-material/Upload';
import SearchIcon from '@mui/icons-material/Search';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import InfoIcon from '@mui/icons-material/Info';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  boxShadow: theme.shadows[1],
}));

interface NavigationProps {
  currentTab: number;
  isDarkMode: boolean;
  onTabChange: (tab: number) => void;
  onThemeToggle: () => void;
}

const navigationTabs = [
  { label: 'Upload Resume', icon: <UploadIcon /> },
  { label: 'Job Matches', icon: <SearchIcon /> },
  { label: 'Saved Jobs', icon: <BookmarkIcon /> },
  { label: 'About', icon: <InfoIcon /> }
];

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  isDarkMode,
  onTabChange,
  onThemeToggle
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <StyledAppBar position="sticky">
      <Toolbar>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ flexGrow: 1 }}>
          <WorkIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h6" component="div" color="primary" fontWeight="bold">
            Resume Job Matcher
          </Typography>
        </Stack>

        {!isMobile && (
          <Tabs
            value={currentTab}
            onChange={(_, value) => onTabChange(value)}
            sx={{ flexGrow: 1, justifyContent: 'center' }}
          >
            {navigationTabs.map((tab, index) => (
              <Tab
                key={index}
                label={tab.label}
                icon={tab.icon}
                iconPosition="start"
                sx={{ minHeight: 64 }}
              />
            ))}
          </Tabs>
        )}

        <IconButton onClick={onThemeToggle} color="inherit">
          {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Toolbar>

      {isMobile && (
        <Tabs
          value={currentTab}
          onChange={(_, value) => onTabChange(value)}
          variant="fullWidth"
          sx={{ borderTop: 1, borderColor: 'divider' }}
        >
          {navigationTabs.map((tab, index) => (
            <Tab
              key={index}
              label={tab.label}
              icon={tab.icon}
              iconPosition="top"
              sx={{ minHeight: 72, fontSize: '0.75rem' }}
            />
          ))}
        </Tabs>
      )}
    </StyledAppBar>
  );
};