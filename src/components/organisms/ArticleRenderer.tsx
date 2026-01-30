"use client";

import { Box, Text, Heading } from "@chakra-ui/react";
import type { ArticleBlock } from "../../types";
import { ListBlock, TwoColumnBlock, ImageGridBlock } from "../molecules/ArticleBlocks";

interface ArticleRendererProps {
  blocks: ArticleBlock[];
}

export function ArticleRenderer({ blocks }: ArticleRendererProps) {
  return (
    <Box as="article">
      {blocks.map((block, index) => (
        <ArticleBlock key={index} block={block} isFirst={index === 0} />
      ))}
    </Box>
  );
}

function ArticleBlock({ block, isFirst }: { block: ArticleBlock; isFirst: boolean }) {
  switch (block.type) {
    case "paragraph":
      return <ParagraphBlock text={block.text} dropcap={block.dropcap || isFirst} lead={block.lead} />;
    case "heading":
      return <HeadingBlock level={block.level} text={block.text} />;
    case "image":
      return <ImageBlock image={block.image} caption={block.caption} width={block.width} />;
    case "pullquote":
      return <PullquoteBlock quote={block.quote} attribution={block.attribution} />;
    case "video":
      return <VideoBlock url={block.url} caption={block.caption} width={block.width} />;
    case "gallery":
      return <GalleryBlock images={block.images} layout={block.layout} />;
    case "list":
      return <ListBlock items={block.items} ordered={block.ordered} />;
    case "two-column":
      return <TwoColumnBlock leftContent={block.leftContent} rightContent={block.rightContent} />;
    case "image-grid":
      return <ImageGridBlock images={block.images} layout={block.layout} />;
    default:
      return null;
  }
}

function ParagraphBlock({ text, dropcap, lead }: { text: string; dropcap?: boolean; lead?: boolean }) {
  if (lead) {
    return (
      <Text
        maxW="42rem"
        mx="auto"
        mb="8"
        fontSize="1.25rem"
        lineHeight="1.6"
        letterSpacing="-0.01em"
        color="harmony.charcoal"
        fontWeight="400"
      >
        {text}
      </Text>
    );
  }

  if (dropcap) {
    return (
      <Box maxW="42rem" mx="auto" mb="6">
        <Text
          as="span"
          float="left"
          fontSize="4rem"
          lineHeight="0.8"
          fontFamily="display"
          fontStyle="italic"
          fontWeight="400"
          mr="2"
          mt="0.5"
          color="harmony.sage"
        >
          {text.charAt(0)}
        </Text>
        <Text
          as="span"
          fontSize="1.0625rem"
          lineHeight="1.75"
          letterSpacing="-0.01em"
          color="harmony.charcoal"
        >
          {text.slice(1)}
        </Text>
      </Box>
    );
  }

  return (
    <Text
      maxW="42rem"
      mx="auto"
      mb="6"
      fontSize="1.0625rem"
      lineHeight="1.75"
      letterSpacing="-0.01em"
      color="harmony.charcoal"
    >
      {text}
    </Text>
  );
}

function HeadingBlock({ level, text }: { level: 2 | 3 | 4; text: string }) {
  const sizes = {
    2: { fontSize: { base: "1.875rem", md: "2.25rem" }, mt: "16", mb: "6" },
    3: { fontSize: { base: "1.5rem", md: "1.875rem" }, mt: "12", mb: "4" },
    4: { fontSize: "1.25rem", mt: "8", mb: "3" },
  };
  
  return (
    <Heading
      as={`h${level}`}
      maxW="42rem"
      mx="auto"
      fontFamily="display"
      fontStyle="italic"
      fontWeight="400"
      color="harmony.charcoal"
      {...sizes[level]}
    >
      {text}
    </Heading>
  );
}

function ImageBlock({ 
  image, 
  caption, 
  width = "wide" 
}: { 
  image: { src: string; alt: string }; 
  caption?: string; 
  width?: "narrow" | "medium" | "wide" | "full";
}) {
  const widthMap = {
    narrow: "38rem",
    medium: "42rem",
    wide: "48rem",
    full: "64rem",
  };

  return (
    <Box
      as="figure"
      maxW={widthMap[width]}
      mx="auto"
      my="12"
    >
      <Box
        bg="harmony.creamDark"
        borderRadius="imageRounded"
        overflow="hidden"
        aspectRatio="16/9"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Text color="harmony.warmGray" fontSize="sm">{image.alt}</Text>
      </Box>
      {caption && (
        <Text
          as="figcaption"
          mt="3"
          fontSize="0.9375rem"
          color="harmony.warmGray"
          textAlign="center"
          fontStyle="italic"
        >
          {caption}
        </Text>
      )}
    </Box>
  );
}

function PullquoteBlock({ quote, attribution }: { quote: string; attribution?: string }) {
  return (
    <Box
      as="blockquote"
      maxW="48rem"
      mx="auto"
      my="16"
      py="8"
      borderTopWidth="1px"
      borderBottomWidth="1px"
      borderColor="harmony.sage"
    >
      <Text
        fontFamily="display"
        fontSize={{ base: "1.5rem", md: "2rem" }}
        fontStyle="italic"
        fontWeight="400"
        lineHeight="1.35"
        color="harmony.charcoal"
        textAlign="center"
        mb={attribution ? "4" : "0"}
      >
        &ldquo;{quote}&rdquo;
      </Text>
      {attribution && (
        <Text
          fontSize="0.9375rem"
          color="harmony.warmGray"
          textAlign="center"
          textTransform="uppercase"
          letterSpacing="0.02em"
        >
          — {attribution}
        </Text>
      )}
    </Box>
  );
}

function VideoBlock({ 
  url, 
  caption, 
  width = "wide" 
}: { 
  url: string; 
  caption?: string; 
  width?: "narrow" | "medium" | "wide" | "full";
}) {
  const widthMap = {
    narrow: "38rem",
    medium: "42rem",
    wide: "48rem",
    full: "64rem",
  };

  const getEmbedUrl = (videoUrl: string) => {
    const youtubeMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
    }
    return videoUrl;
  };

  return (
    <Box
      as="figure"
      maxW={widthMap[width]}
      mx="auto"
      my="12"
    >
      <Box
        position="relative"
        paddingBottom="56.25%"
        borderRadius="imageRounded"
        overflow="hidden"
        bg="harmony.charcoal"
      >
        <iframe
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
          src={getEmbedUrl(url)}
          title="Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </Box>
      {caption && (
        <Text
          as="figcaption"
          mt="3"
          fontSize="0.9375rem"
          color="harmony.warmGray"
          textAlign="center"
          fontStyle="italic"
        >
          {caption}
        </Text>
      )}
    </Box>
  );
}

function GalleryBlock({ 
  images, 
}: { 
  images: { src: string; alt: string }[]; 
  layout?: "grid" | "masonry" | "carousel";
}) {
  return (
    <Box
      maxW="64rem"
      mx="auto"
      my="12"
      display="grid"
      gridTemplateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
      gap="4"
    >
      {images.map((image, index) => (
        <Box
          key={index}
          bg="harmony.creamDark"
          borderRadius="image"
          overflow="hidden"
          aspectRatio="4/3"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Text color="harmony.warmGray" fontSize="sm">{image.alt}</Text>
        </Box>
      ))}
    </Box>
  );
}
