/**
 * Harmony ScrollProgress Atom
 * 
 * Progress bar showing scroll position on page.
 */

'use client';

import React, { useEffect, useState } from 'react';
import { Box } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress();

    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      right="0"
      h="3px"
      bg={harmonyColors.creamDark}
      zIndex="1000"
    >
      <Box
        h="full"
        bg={harmonyColors.teal}
        transition="width 0.1s ease-out"
        w={`${progress}%`}
      />
    </Box>
  );
}
