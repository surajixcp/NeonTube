'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Paper, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (searchTerm) {
      router.push(`/search/${encodeURIComponent(searchTerm)}`);

      setSearchTerm('');
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        borderRadius: 20,
        border: '1px solid #12384a',
        pl: 2,
        boxShadow: '0 0 10px rgba(0,229,255,0.08)',
        mr: { sm: 5 },
        backgroundColor: '#0a1628',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <input
        className="search-bar"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <IconButton type="submit" sx={{ p: '10px', color: '#00e5ff' }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
};

export default SearchBar;
