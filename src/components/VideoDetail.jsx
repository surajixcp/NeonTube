'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import ReactPlayer from 'react-player';
import { Typography, Box, Stack } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import Videos from './Videos';
import Loader from './Loader';
import { fetchFromAPI } from '../utils/fetchFromAPI';
import { normalizeVideoDetail, normalizeSearchResults } from '../utils/normalize';

const VideoDetail = () => {
  const [videoDetail, setVideoDetail] = useState(null);
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    let cancelled = false;

    if (!id) return undefined;

    const loadVideo = async () => {
      setVideoDetail(null);
      setVideos(null);
      setError(null);
      setLoading(true);

      try {
        const detailData = await fetchFromAPI(`video/details?id=${id}`);
        if (cancelled) return;

        const detail = normalizeVideoDetail(detailData);
        setVideoDetail(detail);
        setVideos([]);

        if (!detail?.snippet?.title) return;

        try {
          const relatedData = await fetchFromAPI(
            `search?query=${encodeURIComponent(detail.snippet.title)}`,
          );
          if (cancelled) return;

          setVideos(
            normalizeSearchResults(relatedData).filter((item) => item.id.videoId !== id),
          );
        } catch {
          if (!cancelled) setVideos([]);
        }
      } catch (err) {
        if (cancelled) return;
        setError(err.message);
        setVideoDetail(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadVideo();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <Loader />;

  if (error || !videoDetail?.snippet) {
    return (
      <Typography color="#e6faff" p={2}>
        {error || 'Video not found.'}
      </Typography>
    );
  }

  const {
    snippet: { title, channelId, channelTitle },
    statistics = {},
  } = videoDetail;
  const { viewCount, likeCount } = statistics;

  return (
    <Box minHeight="95vh">
      <Stack direction={{ xs: 'column', md: 'row' }}>
        <Box flex={1}>
          <Box sx={{ width: '100%', position: 'sticky', top: '86px' }}>
            <ReactPlayer url={`https://www.youtube.com/watch?v=${id}`} className="react-player" controls />
            <Typography color="#e6faff" variant="h5" fontWeight="bold" p={2}>
              {title}
            </Typography>
            <Stack direction="row" justifyContent="space-between" sx={{ color: '#e6faff' }} py={1} px={2}>
              <Link href={`/channel/${channelId}`}>
                <Typography variant={{ sm: 'subtitle1', md: 'h6' }} color="#e6faff">
                  {channelTitle}
                  <CheckCircleIcon sx={{ fontSize: '12px', color: '#00e5ff', ml: '5px' }} />
                </Typography>
              </Link>
              <Stack direction="row" gap="20px" alignItems="center">
                {viewCount && (
                  <Typography variant="body1" sx={{ opacity: 0.8, color: '#8ab6c7' }}>
                    {parseInt(viewCount, 10).toLocaleString()} views
                  </Typography>
                )}
                {likeCount && (
                  <Typography variant="body1" sx={{ opacity: 0.8, color: '#8ab6c7' }}>
                    {parseInt(likeCount, 10).toLocaleString()} likes
                  </Typography>
                )}
              </Stack>
            </Stack>
          </Box>
        </Box>
        <Box px={2} py={{ md: 1, xs: 5 }} justifyContent="center" alignItems="center">
          <Videos videos={videos} direction="column" />
        </Box>
      </Stack>
    </Box>
  );
};

export default VideoDetail;
