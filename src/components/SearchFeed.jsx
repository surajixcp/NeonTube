'use client';

import { useState, useEffect } from 'react';
import { Typography, Box } from '@mui/material';
import { useParams } from 'next/navigation';

import { fetchFromAPI } from '../utils/fetchFromAPI';
import { normalizeSearchResults } from '../utils/normalize';
import Videos from './Videos';

const SearchFeed = () => {
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const params = useParams();
  const searchTerm = params?.searchTerm ? decodeURIComponent(params.searchTerm) : '';

  useEffect(() => {
    let cancelled = false;

    if (!searchTerm) return undefined;

    setVideos(null);
    setError(null);
    setLoading(true);

    fetchFromAPI(`search?query=${encodeURIComponent(searchTerm)}`)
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
  }, [searchTerm]);

  return (
    <Box p={2} minHeight="95vh">
      <Typography variant="h4" fontWeight={900} color="#e6faff" mb={3} ml={{ sm: '100px' }}>
        Search Results for <span style={{ color: '#00e5ff' }}>{searchTerm}</span> videos
      </Typography>
      <Box display="flex">
        <Box sx={{ mr: { sm: '100px' } }} />
        <Videos videos={videos} loading={loading} error={error} />
      </Box>
    </Box>
  );
};

export default SearchFeed;
