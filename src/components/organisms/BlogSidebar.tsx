"use client";

import { Box, Flex } from "@chakra-ui/react";
import Link from "next/link";
import { DisplayHeading, BodyText } from "../atoms";

interface BlogSidebarProps {
  categoryLabels: Record<string, string>;
  categoriesTitle: string;
  subscribeTitle: string;
  subscribeDescription: string;
  subscribeCta: {
    label: string;
    href: string;
  };
}

export function BlogSidebar({
  categoryLabels,
  categoriesTitle,
  subscribeTitle,
  subscribeDescription,
  subscribeCta,
}: BlogSidebarProps) {
  return (
    <Box position="sticky" top="120px">
      <Box bg="white" p="6" borderRadius="card" boxShadow="sm" mb="6">
        <Box mb="4">
          <BodyText size="md" fontWeight="semibold">
            {categoriesTitle}
          </BodyText>
        </Box>
        <Flex direction="column" gap="2">
          {Object.entries(categoryLabels).map(([key, label]) => (
            <Box
              key={key}
              _hover={{ color: "harmony.teal" }}
              cursor="pointer"
            >
              <BodyText size="sm" color="muted">
                {label}
              </BodyText>
            </Box>
          ))}
        </Flex>
      </Box>
      <Box bg="harmony.sage" p="6" borderRadius="card">
        <Box mb="3">
          <DisplayHeading as="h3" size="xs" color="light">
            {subscribeTitle}
          </DisplayHeading>
        </Box>
        <Box mb="4" color="whiteAlpha.900">
          <BodyText size="sm">
            {subscribeDescription}
          </BodyText>
        </Box>
        <Link href={subscribeCta.href}>
          <Box
            as="span"
            display="inline-block"
            bg="white"
            color="harmony.sage"
            px="4"
            py="2"
            borderRadius="full"
            fontWeight="500"
            fontSize="sm"
            _hover={{ bg: "harmony.cream" }}
            transition="all 0.2s"
          >
            {subscribeCta.label}
          </Box>
        </Link>
      </Box>
    </Box>
  );
}
