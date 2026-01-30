"use client";

import { Box, Flex } from "@chakra-ui/react";
import Link from "next/link";
import { BodyText } from "../atoms";

interface Update {
  id: string;
  publishedAt: string;
  centre?: string;
  content: string;
  image?: {
    src: string;
    alt: string;
  };
  link?: {
    label: string;
    href: string;
  };
}

interface UpdatesFeedProps {
  updates: Update[];
}

export function UpdatesFeed({ updates }: UpdatesFeedProps) {
  return (
    <Box maxW="42rem" mx="auto">
      {updates.map((update, index) => (
        <Box
          key={update.id}
          py="8"
          borderBottomWidth={index < updates.length - 1 ? "1px" : "0"}
          borderColor="harmony.lightGray"
        >
          <Flex
            gap="3"
            mb="3"
            fontSize="0.9375rem"
            flexWrap="wrap"
          >
            <BodyText size="sm" color="muted">{update.publishedAt}</BodyText>
            {update.centre && (
              <>
                <BodyText size="sm" color="muted">•</BodyText>
                <Box color="harmony.teal" fontWeight="500">
                  <BodyText size="sm">
                    {update.centre}
                  </BodyText>
                </Box>
              </>
            )}
          </Flex>
          
          {update.image && (
            <Box
              bg="harmony.creamDark"
              borderRadius="image"
              aspectRatio="16/9"
              mb="4"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <BodyText size="sm" color="muted">
                {update.image.alt}
              </BodyText>
            </Box>
          )}
          
          <BodyText
            size="lg"
            lineHeight="relaxed"
            mb={update.link ? "4" : "0"}
          >
            {update.content}
          </BodyText>
          
          {update.link && (
            <Link href={update.link.href}>
              <Box
                color="harmony.teal"
                fontWeight="500"
                _hover={{ textDecoration: "underline" }}
              >
                <BodyText size="sm">
                  {update.link.label} →
                </BodyText>
              </Box>
            </Link>
          )}
        </Box>
      ))}
    </Box>
  );
}
