"use client";

import { Grid, GridItem, Box, Text } from "@chakra-ui/react";
import Link from "next/link";
import { Section } from "../atoms";
import { SectionHeader, EventMeta } from "../molecules";
import { DisplayHeading } from "../atoms";

interface Event {
  slug: string;
  title: string;
  date: string;
  time: string;
  endTime?: string;
  location: string;
  category: string;
  poster?: { alt: string };
}

interface FeaturedEventsProps {
  eyebrow?: string;
  title: string;
  events: Event[];
  categoryLabels: Record<string, string>;
}

export function FeaturedEvents({ eyebrow, title, events, categoryLabels }: FeaturedEventsProps) {
  if (events.length === 0) return null;

  return (
    <Section bg="sage">
      <SectionHeader eyebrow={eyebrow} title={title} titleColor="light" />
      <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap="6" mt="10">
        {events.map((event) => (
          <GridItem key={event.slug}>
            <Link href={`/events/${event.slug}`}>
              <Box
                bg="white"
                borderRadius="card"
                overflow="hidden"
                h="full"
                transition="all 0.3s"
                _hover={{ transform: "translateY(-4px)", boxShadow: "xl" }}
              >
                {event.poster ? (
                  <Box
                    bg="harmony.creamDark"
                    aspectRatio="16/9"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Text color="harmony.warmGray" fontSize="sm">
                      {event.poster.alt}
                    </Text>
                  </Box>
                ) : (
                  <Box bg="harmony.teal" py="6" px="4" textAlign="center">
                    <Text color="white" fontSize="sm" fontWeight="600" textTransform="uppercase">
                      {categoryLabels[event.category]}
                    </Text>
                  </Box>
                )}
                <Box p="6">
                  <DisplayHeading as="h3" size="xs" mb="3">
                    {event.title}
                  </DisplayHeading>
                  <EventMeta
                    date={event.date}
                    time={event.time}
                    endTime={event.endTime}
                    location={event.location}
                  />
                  <Text fontSize="sm" color="harmony.teal" fontWeight="500" mt="3">
                    View Details →
                  </Text>
                </Box>
              </Box>
            </Link>
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}
