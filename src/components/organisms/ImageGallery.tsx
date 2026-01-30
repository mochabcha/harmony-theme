"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import { ImageCard } from "../atoms";
import type { ImageContent } from "../../types";

interface ImageGalleryProps {
  images: ImageContent[];
  layout?: "grid" | "masonry" | "scattered";
  columns?: number;
}

export function ImageGallery({ 
  images, 
  layout = "grid",
  columns = 3 
}: ImageGalleryProps) {
  if (layout === "scattered") {
    return (
      <Box position="relative" minH="500px">
        {images.slice(0, 3).map((image, index) => {
          const positions = [
            { top: "0", left: "0", w: "45%", transform: "rotate(-2deg)" },
            { top: "15%", left: "35%", w: "40%", transform: "rotate(1deg)", zIndex: 1 },
            { top: "5%", right: "0", w: "42%", transform: "rotate(2deg)" },
          ];
          const pos = positions[index];
          return (
            <Box
              key={index}
              position="absolute"
              {...pos}
            >
              <ImageCard
                image={image}
                variant="rounded"
                aspectRatio={index === 1 ? "portrait" : "landscape"}
              />
            </Box>
          );
        })}
      </Box>
    );
  }

  return (
    <Grid
      templateColumns={{ base: "1fr", md: `repeat(${Math.min(columns, 2)}, 1fr)`, lg: `repeat(${columns}, 1fr)` }}
      gap={{ base: "4", md: "6" }}
    >
      {images.map((image, index) => (
        <GridItem key={index}>
          <ImageCard
            image={image}
            variant="rounded"
            aspectRatio="portrait"
          />
        </GridItem>
      ))}
    </Grid>
  );
}
