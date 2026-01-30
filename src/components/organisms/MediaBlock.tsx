"use client";

import { Box } from "@chakra-ui/react";
import { ImageCard } from "../atoms";

interface MediaBlockProps {
  image: {
    src: string;
    alt: string;
  };
  variant?: "rounded" | "oval" | "square";
  height?: string | { base: string; md: string };
  aspectRatio?: "square" | "portrait" | "landscape" | "auto";
}

export function MediaBlock({
  image,
  variant = "rounded",
  height = { base: "350px", md: "450px" },
  aspectRatio = "auto",
}: MediaBlockProps) {
  return (
    <Box position="relative" h={height}>
      <ImageCard image={image} variant={variant} aspectRatio={aspectRatio} />
    </Box>
  );
}
