"use client";

import { Box, Flex } from "@chakra-ui/react";
import Link from "next/link";
import { DisplayHeading, BodyText, Eyebrow } from "../atoms";

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime?: string;
  featuredImage: {
    src: string;
    alt: string;
  };
}

interface BlogArticleListProps {
  articles: Article[];
  categoryLabels: Record<string, string>;
}

export function BlogArticleList({ articles, categoryLabels }: BlogArticleListProps) {
  return (
    <>
      {articles.map((article, index) => (
        <Link key={article.slug} href={`/blog/${article.slug}`}>
          <Box
            mb="12"
            pb="12"
            borderBottomWidth={index < articles.length - 1 ? "1px" : "0"}
            borderColor="harmony.lightGray"
            transition="opacity 0.2s"
            _hover={{ opacity: 0.8 }}
          >
            <Box
              bg="harmony.creamDark"
              borderRadius="imageRounded"
              aspectRatio="16/9"
              mb="6"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <BodyText size="sm" color="muted">
                {article.featuredImage.alt}
              </BodyText>
            </Box>
            <Box mb="3">
              <Eyebrow color="accent">
                {categoryLabels[article.category]}
              </Eyebrow>
            </Box>
            <DisplayHeading as="h2" size="sm" mb="3">
              {article.title}
            </DisplayHeading>
            <BodyText size="lg" lineHeight="relaxed" mb="4">
              {article.excerpt}
            </BodyText>
            <Flex gap="3" fontSize="0.9375rem" color="harmony.lightGray">
              <BodyText size="sm" color="muted">{article.publishedAt}</BodyText>
              {article.readTime && (
                <>
                  <BodyText size="sm" color="muted">•</BodyText>
                  <BodyText size="sm" color="muted">{article.readTime} read</BodyText>
                </>
              )}
            </Flex>
          </Box>
        </Link>
      ))}
    </>
  );
}
