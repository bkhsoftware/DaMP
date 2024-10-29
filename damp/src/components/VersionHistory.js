// src/components/VersionHistory.js
import React, { useState } from 'react';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot, TimelineOppositeContent } from '@mui/lab';
import { Typography, Paper, Box, Chip, Collapse, IconButton, Stack, useTheme } from '@mui/material';
import { ExpandMore as ExpandMoreIcon, BugReport, Add, Speed, Security, Update } from '@mui/icons-material';

const getChangeTypeIcon = (type) => {
  switch (type) {
    case 'bug':
      return <BugReport fontSize="small" />;
    case 'feature':
      return <Add fontSize="small" />;
    case 'performance':
      return <Speed fontSize="small" />;
    case 'security':
      return <Security fontSize="small" />;
    default:
      return <Update fontSize="small" />;
  }
};

const getChangeTypeColor = (type) => {
  switch (type) {
    case 'bug':
      return 'error';
    case 'feature':
      return 'success';
    case 'performance':
      return 'info';
    case 'security':
      return 'warning';
    default:
      return 'default';
  }
};

const versions = [
  {
    version: '1.0.0',
    date: '2024-03',
    type: 'major',
    changes: [
      {
        type: 'feature',
        description: 'Initial release of DaMP',
        details: 'First stable release with core functionality'
      },
      {
        type: 'feature',
        description: 'Integration with CosmicSyncCore',
        details: 'Added P2P synchronization capabilities'
      },
      {
        type: 'security',
        description: 'End-to-end encryption implementation',
        details: 'Secure data sharing between peers'
      }
    ]
  },
  {
    version: '0.2.0',
    date: '2024-02',
    type: 'minor',
    changes: [
      {
        type: 'feature',
        description: 'User profiles and authentication',
        details: 'Added user management and authentication system'
      },
      {
        type: 'feature',
        description: 'Recipe search functionality',
        details: 'Implemented advanced recipe search and filtering'
      },
      {
        type: 'bug',
        description: 'Fixed offline data sync issues',
        details: 'Resolved conflicts in offline data synchronization'
      }
    ]
  },
  {
    version: '0.1.0',
    date: '2024-01',
    type: 'minor',
    changes: [
      {
        type: 'feature',
        description: 'Project initialization',
        details: 'Initial setup of the PWA architecture'
      },
      {
        type: 'feature',
        description: 'Basic meal planning features',
        details: 'Implemented core meal planning functionality'
      }
    ]
  }
];

const VersionHistory = () => {
  const theme = useTheme();
  const [expandedVersions, setExpandedVersions] = useState({});

  const toggleVersion = (version) => {
    setExpandedVersions(prev => ({
      ...prev,
      [version]: !prev[version]
    }));
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Version History
      </Typography>
      <Timeline>
        {versions.map((version, index) => (
          <TimelineItem key={version.version}>
            <TimelineOppositeContent sx={{ flex: 0.2 }}>
              <Typography variant="caption" color="text.secondary">
                {version.date}
              </Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot 
                color={version.type === 'major' ? 'primary' : 'secondary'}
                variant={version.type === 'major' ? 'filled' : 'outlined'}
              />
              {index < versions.length - 1 && <TimelineConnector />}
            </TimelineSeparator>
            <TimelineContent>
              <Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="h6">
                    Version {version.version}
                  </Typography>
                  <Chip 
                    label={version.type}
                    size="small"
                    color={version.type === 'major' ? 'primary' : 'default'}
                  />
                  <IconButton
                    size="small"
                    onClick={() => toggleVersion(version.version)}
                    sx={{
                      transform: expandedVersions[version.version] ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s'
                    }}
                  >
                    <ExpandMoreIcon />
                  </IconButton>
                </Box>
                <Collapse in={expandedVersions[version.version]}>
                  <Stack spacing={1} sx={{ mt: 1 }}>
                    {version.changes.map((change, i) => (
                      <Box
                        key={i}
                        sx={{
                          p: 1,
                          borderRadius: 1,
                          bgcolor: 'background.default'
                        }}
                      >
                        <Box display="flex" alignItems="center" gap={1}>
                          <Chip
                            icon={getChangeTypeIcon(change.type)}
                            label={change.type}
                            size="small"
                            color={getChangeTypeColor(change.type)}
                          />
                          <Typography variant="body1">
                            {change.description}
                          </Typography>
                        </Box>
                        {change.details && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5, ml: 7 }}
                          >
                            {change.details}
                          </Typography>
                        )}
                      </Box>
                    ))}
                  </Stack>
                </Collapse>
              </Box>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Paper>
  );
};

export default VersionHistory;
