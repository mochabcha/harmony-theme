"use client";

import { Grid, GridItem } from "@chakra-ui/react";
import { TopicCard } from "../molecules";

interface Topic {
  title: string;
  description: string;
  articles: string[];
}

interface TopicGridProps {
  topics: Topic[];
}

export function TopicGrid({ topics }: TopicGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap="8">
      {topics.map((topic) => (
        <GridItem key={topic.title}>
          <TopicCard {...topic} />
        </GridItem>
      ))}
    </Grid>
  );
}
