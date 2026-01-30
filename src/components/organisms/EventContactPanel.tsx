"use client";

import { Box, Text } from "@chakra-ui/react";
import { Button } from "../atoms";

interface EventContactPanelProps {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function EventContactPanel({ title, description, buttonLabel, buttonHref }: EventContactPanelProps) {
  return (
    <Box bg="harmony.creamDark" p="6" borderRadius="card">
      <Text fontFamily="body" fontSize="sm" fontWeight="600" color="harmony.charcoal" mb="3">
        {title}
      </Text>
      <Text fontSize="sm" color="harmony.warmGray" mb="4">
        {description}
      </Text>
      <Button href={buttonHref} variant="outline" colorScheme="teal" size="sm">
        {buttonLabel}
      </Button>
    </Box>
  );
}
