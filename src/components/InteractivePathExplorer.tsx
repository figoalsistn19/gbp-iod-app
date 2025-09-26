// src/components/InteractivePathExplorer.tsx
'use client';
import React, { useState, useMemo } from 'react';
import { Chart } from 'react-google-charts';
import { pathData } from '../data/pathData';
import { Box, Typography, ToggleButton, ToggleButtonGroup, Button, Menu, MenuItem, Paper, IconButton } from '@mui/material';
import { ArrowDropDown as ArrowDropDownIcon, Add as AddIcon, ArrowForward as ArrowForwardIcon } from '@mui/icons-material';

// Chart styling options
export const options = {
  sankey: {
    node: {
      label: { fontSize: 14, color: '#1f2937' },
      labelPadding: 20,
      width: 30,
    },
    link: {
      colorMode: 'gradient',
    },
  },
};

type DeviceFilter = 'All' | 'Mobile' | 'Desktop';
type UserTypeFilter = 'All' | 'New' | 'Returning';

const InteractivePathExplorer: React.FC = () => {
  // --- STATE MANAGEMENT ---
  const [deviceFilter, setDeviceFilter] = useState<DeviceFilter>('All');
  const [userTypeFilter, setUserTypeFilter] = useState<UserTypeFilter>('All');
  // State for the selected path, starting at 'Homepage'
  const [steps, setSteps] = useState<string[]>(['Homepage']);
  // State for managing the dropdown menus
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState<number | null>(null);

  // --- DATA FILTERING LOGIC ---
  const googleChartData = useMemo(() => {
    // 1. First, filter by device and user type
    const preFilteredLinks = pathData.links.filter(link => {
      const deviceMatch = deviceFilter === 'All' || link.device === deviceFilter;
      const userTypeMatch = userTypeFilter === 'All' || link.userType === userTypeFilter;
      return deviceMatch && userTypeMatch;
    });

    // 2. Then, filter based on the selected path (`steps`)
    const visibleLinks = new Set<string>();
    for (let i = 0; i < steps.length; i++) {
      const sourceNode = steps[i];
      const nextStepNode = steps[i + 1];

      const outgoingLinks = preFilteredLinks.filter(link => link.source === sourceNode);
      if (nextStepNode) {
        // If a next step is defined, only show the link connecting to it
        const selectedLink = outgoingLinks.find(link => link.target === nextStepNode);
        if (selectedLink) visibleLinks.add(JSON.stringify(selectedLink));
      } else {
        // If it's the last step, show all possible next paths
        outgoingLinks.forEach(link => visibleLinks.add(JSON.stringify(link)));
      }
    }

    // 3. Aggregate the final set of links
    const aggregated = new Map<string, number>();
    Array.from(visibleLinks).forEach(linkStr => {
        const link = JSON.parse(linkStr);
        const key = `${link.source}:${link.target}`;
        const currentValue = aggregated.get(key) || 0;
        aggregated.set(key, currentValue + link.value);
    });

    // 4. Transform for Google Charts
    const header = ['From', 'To', 'Weight'];
    const transformedLinks = Array.from(aggregated.entries()).map(([key, value]) => {
      const [source, target] = key.split(':');
      return [source, target, value];
    });

    return [header, ...transformedLinks];
  }, [deviceFilter, userTypeFilter, steps]); // Re-run when any filter changes

  // --- EVENT HANDLERS for Menus ---
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, index: number) => {
    setAnchorEl(event.currentTarget);
    setCurrentStepIndex(index);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setCurrentStepIndex(null);
  };

  const handleMenuItemClick = (nodeId: string) => {
    if (currentStepIndex !== null) {
      // Replace all subsequent steps with the new selection
      setSteps(prev => [...prev.slice(0, currentStepIndex! + 1), nodeId]);
    }
    handleMenuClose();
  };

  const getPossibleNextSteps = (sourceNodeId: string) => {
    return [...new Set(pathData.links
      .filter(link => link.source === sourceNodeId)
      .map(link => link.target))];
  };

  return (
    <Box>
      {/* --- Filter Controls --- */}
      <Paper variant="outlined" sx={{ p: 2, mb: 3, backgroundColor: '#f9fafb' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Typography variant="subtitle2" sx={{color: '#6b7280'}}>Filters</Typography>
            <Box>
              <ToggleButtonGroup value={deviceFilter} exclusive onChange={(e, val) => val && setDeviceFilter(val)} size="small">
                <ToggleButton value="All">All Devices</ToggleButton>
                <ToggleButton value="Desktop">Desktop</ToggleButton>
                <ToggleButton value="Mobile">Mobile</ToggleButton>
              </ToggleButtonGroup>
            </Box>
            <Box>
              <ToggleButtonGroup value={userTypeFilter} exclusive onChange={(e, val) => val && setUserTypeFilter(val)} size="small">
                <ToggleButton value="All">All Users</ToggleButton>
                <ToggleButton value="New">New</ToggleButton>
                <ToggleButton value="Returning">Returning</ToggleButton>
              </ToggleButtonGroup>
            </Box>
        </Box>
      </Paper>

      {/* --- Interactive Step Headers --- */}
      <Box display="flex" alignItems="center" flexWrap="wrap" gap={1} mb={3}>
        {steps.map((stepId, index) => (
          <React.Fragment key={index}>
            <Paper variant="outlined" sx={{ p: 1 }}>
              <Typography variant="caption" display="block" sx={{ color: '#6b7280' }}>
                {index === 0 ? 'STARTING POINT' : `STEP +${index}`}
              </Typography>
              <Button onClick={(e) => handleMenuClick(e, index)} endIcon={<ArrowDropDownIcon />} sx={{ textTransform: 'none', color: 'black' }}>
                {stepId}
              </Button>
            </Paper>
            {index < steps.length -1 && <ArrowForwardIcon color="disabled" />}
          </React.Fragment>
        ))}
         {getPossibleNextSteps(steps[steps.length - 1]).length > 0 && (
            <IconButton color="primary" onClick={(e) => handleMenuClick(e, steps.length - 1)}>
                <AddIcon />
            </IconButton>
         )}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          {currentStepIndex !== null && getPossibleNextSteps(steps[currentStepIndex]).map(nodeId => (
            <MenuItem key={nodeId} onClick={() => handleMenuItemClick(nodeId)}>
              {nodeId}
            </MenuItem>
          ))}
        </Menu>
      </Box>

      {/* --- The Chart --- */}
      <Box sx={{ height: '500px', width: '100%' }}>
        {googleChartData.length > 1 ? (
          <Chart chartType="Sankey" width="100%" height="500px" data={googleChartData} options={options} />
        ) : (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            <Typography color="text.secondary">No data available for the selected path and filters.</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default InteractivePathExplorer;