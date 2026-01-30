"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import Link from "next/link";
import { DisplayHeading, BodyText, Eyebrow } from "../atoms";

interface NewsPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
}

interface NewsGridProps {
  posts: NewsPost[];
}

export function NewsGrid({ posts }: NewsGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap="8">
      {posts.map((post) => (
        <GridItem key={post.slug}>
          <Link href={`/${post.slug}`}>
            <Box
              bg="white"
              borderRadius="card"
              overflow="hidden"
              boxShadow="sm"
              transition="all 0.3s"
              _hover={{ boxShadow: "lg", transform: "translateY(-4px)" }}
              h="full"
            >
              <Box h="180px" bg="harmony.creamDark" display="flex" alignItems="center" justifyContent="center">
                <BodyText size="sm" color="muted">Article Image</BodyText>
              </Box>
              <Box p="6">
                <Box mb="2">
                  <Eyebrow color="accent">
                    {post.category}
                  </Eyebrow>
                </Box>
                <Box mb="2" lineClamp={2}>
                  <DisplayHeading as="h3" size="xs">
                    {post.title}
                  </DisplayHeading>
                </Box>
                <Box mb="3" lineClamp={2}>
                  <BodyText size="sm" color="muted">
                    {post.excerpt}
                  </BodyText>
                </Box>
                <BodyText size="xs" color="muted">
                  {post.date}
                </BodyText>
              </Box>
            </Box>
          </Link>
        </GridItem>
      ))}
    </Grid>
  );
}
