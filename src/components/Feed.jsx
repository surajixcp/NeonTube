'use client';

import React, { useEffect, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';

import { fetchFromAPI } from '../utils/fetchFromAPI';
import { normalizeSearchResults } from '../utils/normalize';
import Videos from './Videos';
import Sidebar from './Sidebar';

const Feed = () => {
  const [selectedCategory, setSelectedCategory] = useState('New');
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    setVideos(null);
    setError(null);
    setLoading(true);

    fetchFromAPI(`search?query=${encodeURIComponent(selectedCategory)}`)
      .then((data) => {
        if (!cancelled) setVideos(normalizeSearchResults(data));
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategory]);

  return (
    <Stack sx={{ flexDirection: { sx: 'column', md: 'row' } }}>
      <Box
        sx={{
          height: { sx: 'auto', md: '92vh' },
          borderRight: '1px solid #0f2a3a',
          px: { sx: 0, md: 2 },
          backgroundColor: '#050b14',
        }}
      >
        <Sidebar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

        <Typography className="copyright" variant="body2" sx={{ mt: 1.5, color: '#8ab6c7' }}>
          Copyright © 2026 NeonTube
        </Typography>
      </Box>

      <Box p={2} sx={{ overflowY: 'auto', height: '90vh', flex: 2 }}>
        <Typography variant="h4" fontWeight="bold" mb={2} sx={{ color: '#e6faff' }}>
          {selectedCategory} <span style={{ color: '#00e5ff' }}>videos</span>
        </Typography>

        <Videos videos={videos} loading={loading} error={error} />
      </Box>
    </Stack>
  );
};

export default Feed;
