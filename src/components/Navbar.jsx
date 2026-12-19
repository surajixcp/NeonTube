'use client';

import { Stack, Typography } from '@mui/material';
import Link from 'next/link';
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled';

import SearchBar from './SearchBar';

const Navbar = () => (
  <Stack
    direction="row"
    alignItems="center"
    p={2}
    sx={{
      position: 'sticky',
      background: '#050b14',
      top: 0,
      justifyContent: 'space-between',
      borderBottom: '1px solid #0f2a3a',
      zIndex: 100,
    }}
  >
    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <PlayCircleFilledIcon sx={{ color: '#00e5ff', fontSize: 40, filter: 'drop-shadow(0 0 6px rgba(0,229,255,0.8))' }} />
      <Typography
        variant="h5"
        sx={{
          color: '#e6faff',
          fontWeight: 800,
          letterSpacing: '0.5px',
          display: { xs: 'none', sm: 'block' },
        }}
      >
        Neon<span style={{ color: '#00e5ff' }}>Tube</span>
      </Typography>
    </Link>
    <SearchBar />
  </Stack>
);

export default Navbar;
