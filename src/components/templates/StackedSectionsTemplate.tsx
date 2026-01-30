"use client";

import { Box } from "@chakra-ui/react";

interface SectionSlot {
  content: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  py?: string | { base: string; md: string };
}

interface StackedSectionsTemplateProps {
  sections: SectionSlot[];
}

export function StackedSectionsTemplate({ sections }: StackedSectionsTemplateProps) {
  return (
    <>
      {sections.map((section, index) => (
        <Box
          key={index}
          bg={section.bg ? `harmony.${section.bg}` : undefined}
          py={section.py || { base: "16", md: "24" }}
        >
          <Box maxW="7xl" mx="auto" px={{ base: "4", md: "8" }}>
            {section.content}
          </Box>
        </Box>
      ))}
    </>
  );
}
