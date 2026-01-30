/**
 * Harmony HorizontalCarousel Molecule
 * 
 * Horizontally scrollable carousel with navigation arrows.
 */

'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Box, Flex, IconButton } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface HorizontalCarouselProps {
  children: React.ReactNode;
  gap?: number;
}

export function HorizontalCarousel({ children, gap = 6 }: HorizontalCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <Box position="relative">
      {canScrollLeft && (
        <IconButton
          aria-label="Scroll left"
          position="absolute"
          left="-4"
          top="50%"
          transform="translateY(-50%)"
          zIndex="2"
          bg="white"
          borderRadius="full"
          boxShadow="lg"
          _hover={{ bg: harmonyColors.cream }}
          onClick={() => scroll('left')}
          size="lg"
        >
          ←
        </IconButton>
      )}

      <Box
        ref={scrollRef}
        overflowX="auto"
        overflowY="hidden"
        css={{
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        }}
        onScroll={checkScroll}
      >
        <Flex gap={gap} pb="2">
          {children}
        </Flex>
      </Box>

      {canScrollRight && (
        <IconButton
          aria-label="Scroll right"
          position="absolute"
          right="-4"
          top="50%"
          transform="translateY(-50%)"
          zIndex="2"
          bg="white"
          borderRadius="full"
          boxShadow="lg"
          _hover={{ bg: harmonyColors.cream }}
          onClick={() => scroll('right')}
          size="lg"
        >
          →
        </IconButton>
      )}
    </Box>
  );
}
