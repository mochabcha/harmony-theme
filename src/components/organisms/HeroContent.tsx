"use client";

import { Box } from "@chakra-ui/react";
import { DisplayHeading, BodyText, Button } from "../atoms";
import type { HeroContent as HeroContentType } from "../../types";

interface HeroContentProps {
  content: HeroContentType;
  align?: "left" | "center";
  color?: "dark" | "light";
}

export function HeroContent({
  content,
  align = "center",
  color = "dark",
}: HeroContentProps) {
  return (
    <Box textAlign={align}>
      <DisplayHeading as="h1" size="xl" align={align} color={color} mb="6">
        {content.title}
      </DisplayHeading>
      {content.description && (
        <BodyText 
          size="lg" 
          align={align}
          color={color === "dark" ? "muted" : "lightMuted"}
        >
          {content.description}
        </BodyText>
      )}
      {content.primaryCta && (
        <Box mt="8">
          <Button href={content.primaryCta.href} variant="solid" colorScheme="teal">
            {content.primaryCta.label}
          </Button>
        </Box>
      )}
    </Box>
  );
}
