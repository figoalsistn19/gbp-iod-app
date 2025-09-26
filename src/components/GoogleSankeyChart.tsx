// src/components/InteractiveGoogleSankey.tsx
'use client';
import React, { useState, useMemo } from 'react';
import { Chart } from 'react-google-charts';
import { pathData } from '../data/pathData';
import { Box, Typography, ToggleButton, ToggleButtonGroup } from '@mui/material';

export const options = {
  sankey: {
    node: {
      label: { fontSize: 14 },
    },
    link: {
      colorMode: 'gradient',
    },
  },
};

type DeviceFilter = 'All' | 'Mobile' | 'Desktop';
type UserTypeFilter = 'All' | 'New' | 'Returning';

const InteractiveGoogleSankey: React.FC = () => {
  const [deviceFilter, setDeviceFilter] = useState<DeviceFilter>('All');
  const [userTypeFilter, setUserTypeFilter] = useState<UserTypeFilter>('All');

  const handleDeviceChange = (event: React.MouseEvent<HTMLElement>, newDevice: DeviceFilter | null) => {
    if (newDevice !== null) setDeviceFilter(newDevice);
  };
  const handleUserTypeChange = (event: React.MouseEvent<HTMLElement>, newUserType: UserTypeFilter | null) => {
    if (newUserType !== null) setUserTypeFilter(newUserType);
  };

  const googleChartData = useMemo(() => {
    const filteredLinks = pathData.links.filter(link => {
      const deviceMatch = deviceFilter === 'All' || link.device === deviceFilter;
      const userTypeMatch = userTypeFilter === 'All' || link.userType === userTypeFilter;
      return deviceMatch && userTypeMatch;
    });

    const aggregated = new Map<string, number>();
    filteredLinks.forEach(link => {
      const key = `${link.source}:${link.target}`;
      const currentValue = aggregated.get(key) || 0;
      aggregated.set(key, currentValue + link.value);
    });
    
    // ** THE FIX IS HERE **
    // The header should be a single array, not an array within an array.
    const header = ['From', 'To', 'Weight'];

    const transformedLinks = Array.from(aggregated.entries()).map(([key, value]) => {
      const [source, target] = key.split(':');
      return [source, target, value];
    });

    return [header, ...transformedLinks];
  }, [deviceFilter, userTypeFilter]);

  return (
    <Box>
      {/* --- Filter Controls --- */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
        <Box>
          <Typography variant="subtitle2" gutterBottom>Device Type</Typography>
          <ToggleButtonGroup value={deviceFilter} exclusive onChange={handleDeviceChange} size="small">
            <ToggleButton value="All">All</ToggleButton>
            <ToggleButton value="Desktop">Desktop</ToggleButton>
            <ToggleButton value="Mobile">Mobile</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Box>
          <Typography variant="subtitle2" gutterBottom>User Type</Typography>
          <ToggleButtonGroup value={userTypeFilter} exclusive onChange={handleUserTypeChange} size="small">
            <ToggleButton value="All">All</ToggleButton>
            <ToggleButton value="New">New</ToggleButton>
            <ToggleButton value="Returning">Returning</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* --- The Chart --- */}
      <Box sx={{ height: '500px', width: '100%' }}>
        {googleChartData.length > 1 ? (
          <Chart chartType="Sankey" width="100%" height="500px" data={googleChartData} options={options} />
        ) : (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            <Typography color="text.secondary">No data available for the selected filters.</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default InteractiveGoogleSankey;