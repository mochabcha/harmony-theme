"use client";

import { Grid, GridItem } from "@chakra-ui/react";
import { Section } from "../atoms";
import { SectionHeader, ArticlePreview } from "../molecules";

interface Article {
  title: string;
  category: string;
  href: string;
}

interface FeaturedArticlesProps {
  eyebrow?: string;
  title: string;
  articles: Article[];
  bg?: "cream" | "sage" | "white";
}

export function FeaturedArticles({ 
  eyebrow, 
  title, 
  articles,
  bg = "sage",
}: FeaturedArticlesProps) {
  const color = bg === "sage" ? "light" : "dark";
  const variant = bg === "sage" ? "light" : "dark";

  return (
    <Section bg={bg}>
      <SectionHeader eyebrow={eyebrow} title={title} titleColor={color} />
      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap="6" mt="12">
        {articles.map((article) => (
          <GridItem key={article.title}>
            <ArticlePreview {...article} variant={variant} />
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}
