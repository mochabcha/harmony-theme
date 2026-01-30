"use client";

import { Box, Grid, GridItem, Text, Heading, Flex } from "@chakra-ui/react";
import Link from "next/link";
import type { BlogPost } from "../../types";

interface RelatedArticlesProps {
  articles: BlogPost[];
  currentSlug?: string;
}

const categoryLabels: Record<string, string> = {
  news: "News",
  curriculum: "Curriculum",
  wellbeing: "Wellbeing",
  community: "Community",
};

export function RelatedArticles({ articles, currentSlug }: RelatedArticlesProps) {
  const filteredArticles = articles
    .filter((article) => article.slug !== currentSlug)
    .slice(0, 3);

  if (filteredArticles.length === 0) return null;

  return (
    <Box py="16" borderTopWidth="1px" borderColor="harmony.lightGray">
      <Heading
        fontFamily="display"
        fontSize={{ base: "1.875rem", md: "2.25rem" }}
        fontStyle="italic"
        fontWeight="400"
        color="harmony.charcoal"
        mb="10"
        textAlign="center"
      >
        Related Reading
      </Heading>
      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap="8">
        {filteredArticles.map((article) => (
          <GridItem key={article.slug}>
            <Link href={`/blog/${article.slug}`}>
              <Box
                transition="opacity 0.2s"
                _hover={{ opacity: 0.8 }}
              >
                <Box
                  bg="harmony.creamDark"
                  borderRadius="imageRounded"
                  aspectRatio="16/9"
                  mb="4"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Text color="harmony.warmGray" fontSize="sm">
                    {article.featuredImage.alt}
                  </Text>
                </Box>
                <Text
                  fontSize="0.8125rem"
                  fontWeight="600"
                  textTransform="uppercase"
                  letterSpacing="0.02em"
                  color="harmony.teal"
                  mb="2"
                >
                  {categoryLabels[article.category]}
                </Text>
                <Heading
                  fontFamily="display"
                  fontSize="lg"
                  fontStyle="italic"
                  fontWeight="400"
                  color="harmony.charcoal"
                  lineHeight="1.3"
                  mb="2"
                  lineClamp={2}
                >
                  {article.title}
                </Heading>
                <Flex gap="2" fontSize="0.8125rem" color="harmony.lightGray">
                  <Text>{article.publishedAt}</Text>
                  {article.readTime && (
                    <>
                      <Text>•</Text>
                      <Text>{article.readTime}</Text>
                    </>
                  )}
                </Flex>
              </Box>
            </Link>
          </GridItem>
        ))}
      </Grid>
    </Box>
  );
}
