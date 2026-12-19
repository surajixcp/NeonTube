'use client';

import React from 'react';
import { Stack, Box, Typography } from '@mui/material';

import ChannelCard from './ChannelCard';
import Loader from './Loader';
import VideoCard from './VideoCard';

const Videos = ({ videos, direction, loading, error }) => {
  if (loading || (videos == null && !error)) return <Loader />;

  if (error) {
    return (
      <Typography color="#e6faff" sx={{ mt: 2 }}>
        {error}
      </Typography>
    );
  }

  if (!videos.length) {
    return (
      <Typography color="#e6faff" sx={{ mt: 2 }}>
        No videos found.
      </Typography>
    );
  }

  return (
    <Stack
      direction={direction || 'row'}
      flexWrap="wrap"
      justifyContent="flex-start"
      alignItems="flex-start"
      gap={2}
    >
      {videos.map((item, idx) => {
        const key = item.id?.videoId || item.id?.channelId || idx;

        return (
          <Box key={key}>
            {item.id?.videoId && <VideoCard video={item} />}
            {item.id?.channelId && <ChannelCard channelDetail={item} />}
          </Box>
        );
      })}
    </Stack>
  );
};

export default Videos;
