'use client';

import React from 'react';
import { Box, CircularProgress, Stack } from '@mui/material';

const Loader = () => (
  <Box minHeight="95vh">
    <Stack direction="row" justifyContent="center" alignItems="center" height="80vh">
      <CircularProgress sx={{ color: '#00e5ff' }} />
    </Stack>
  </Box>
);

export default Loader;
