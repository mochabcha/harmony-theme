"use client";

import { Box, Flex } from "@chakra-ui/react";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PillImage } from "../atoms";

interface CarouselImage {
  src?: string;
  alt: string;
  variant?: "full" | "arch-top" | "arch-bottom";
}

interface StaggeredImageCarouselProps {
  images: CarouselImage[];
  title?: string;
}

export function StaggeredImageCarousel({ images }: StaggeredImageCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const getVerticalOffset = (index: number) => {
    const offsets = [0, 40, -20, 60, 10, -30];
    return offsets[index % offsets.length];
  };

  const getHeight = (index: number) => {
    const heights = ["380px", "320px", "400px", "340px", "360px", "300px"];
    return heights[index % heights.length];
  };

  return (
    <Box position="relative" py="8">
      {/* Navigation Arrows */}
      <Flex
        position="absolute"
        top="50%"
        left="4"
        transform="translateY(-50%)"
        zIndex="10"
      >
        <Box
          as="button"
          onClick={() => scroll("left")}
          p="3"
          borderRadius="full"
          bg="white"
          boxShadow="lg"
          _hover={{ bg: "gray.50", transform: "scale(1.1)" }}
          transition="all 0.2s"
        >
          <ChevronLeft size={24} />
        </Box>
      </Flex>
      <Flex
        position="absolute"
        top="50%"
        right="4"
        transform="translateY(-50%)"
        zIndex="10"
      >
        <Box
          as="button"
          onClick={() => scroll("right")}
          p="3"
          borderRadius="full"
          bg="white"
          boxShadow="lg"
          _hover={{ bg: "gray.50", transform: "scale(1.1)" }}
          transition="all 0.2s"
        >
          <ChevronRight size={24} />
        </Box>
      </Flex>

      {/* Scrollable Container */}
      <Flex
        ref={scrollRef}
        overflowX="auto"
        gap="6"
        px="16"
        py="12"
        css={{
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          scrollSnapType: "x mandatory",
        }}
        align="flex-end"
      >
        {images.map((image, index) => (
          <Box
            key={index}
            flexShrink={0}
            width="280px"
            transform={`translateY(${getVerticalOffset(index)}px)`}
            css={{ scrollSnapAlign: "start" }}
          >
            <PillImage
              src={image.src || ""}
              alt={image.alt}
              variant={image.variant || "arch-top"}
              height={getHeight(index)}
              width="100%"
            />
          </Box>
        ))}
      </Flex>
    </Box>
  );
}
