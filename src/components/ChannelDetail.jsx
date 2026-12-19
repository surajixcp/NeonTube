'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Box, Typography } from '@mui/material';

import Videos from './Videos';
import ChannelCard from './ChannelCard';
import { fetchFromAPI } from '../utils/fetchFromAPI';
import { normalizeChannelDetail, normalizeSearchResults } from '../utils/normalize';

const ChannelDetail = () => {
  const [channelDetail, setChannelDetail] = useState(null);
  const [videos, setVideos] = useState(null);
  const [error, setError] = useState(null);

  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    let cancelled = false;

    if (!id) return undefined;

    const loadChannel = async () => {
      setChannelDetail(null);
      setVideos(null);
      setError(null);

      try {
        const detailData = await fetchFromAPI(`channel/details?id=${id}`);
        if (cancelled) return;

        const detail = normalizeChannelDetail(detailData);
        setChannelDetail(detail);
        setVideos([]);

        if (!detail?.snippet?.title) return;

        try {
          const videosData = await fetchFromAPI('channel/videos', {
            id,
            filter: 'videos_latest',
            cursor: '',
            hl: 'en',
            gl: 'US',
          });
          if (cancelled) return;

          let channelVideos = normalizeSearchResults(videosData);

          // youtube138 sometimes returns an empty list here; fall back to search.
          if (!channelVideos.length) {
            const searchData = await fetchFromAPI(
              `search?query=${encodeURIComponent(detail.snippet.title)}`,
            );
            if (cancelled) return;

            const results = normalizeSearchResults(searchData);
            channelVideos = results.filter((item) => item.snippet.channelId === id);
            if (!channelVideos.length) channelVideos = results.filter((item) => item.id.videoId);
          }

          setVideos(channelVideos);
        } catch {
          if (!cancelled) setVideos([]);
        }
      } catch (err) {
        if (cancelled) return;
        setError(err.message);
        setChannelDetail(null);
      }
    };

    loadChannel();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <Box minHeight="95vh">
      <Box>
        <div
          style={{
            height: '300px',
            background:
              'linear-gradient(90deg, rgba(0,40,60,1) 0%, rgba(0,229,255,0.9) 50%, rgba(0,70,90,1) 100%)',
            zIndex: 10,
          }}
        />
        <ChannelCard channelDetail={channelDetail} marginTop="-93px" />
      </Box>
      {error && (
        <Typography color="#e6faff" p={2}>
          {error}
        </Typography>
      )}
      <Box p={2} display="flex">
        <Box sx={{ mr: { sm: '100px' } }} />
        <Videos videos={videos} />
      </Box>
    </Box>
  );
};

export default ChannelDetail;
