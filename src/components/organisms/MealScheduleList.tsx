"use client";

import { Stack, Box, Text } from "@chakra-ui/react";

interface MealScheduleItem {
  time: string;
  meal: string;
  description: string;
}

interface MealScheduleListProps {
  items: MealScheduleItem[];
}

export function MealScheduleList({ items }: MealScheduleListProps) {
  return (
    <Stack gap="4" maxW="2xl">
      {items.map((item) => (
        <Box
          key={item.meal}
          bg="whiteAlpha.100"
          p="5"
          borderRadius="lg"
          borderLeftWidth="4px"
          borderLeftColor="white"
        >
          <Text color="whiteAlpha.700" fontSize="sm" mb="1">
            {item.time}
          </Text>
          <Text color="white" fontWeight="600" fontSize="lg" mb="1">
            {item.meal}
          </Text>
          <Text color="whiteAlpha.800" fontSize="sm">
            {item.description}
          </Text>
        </Box>
      ))}
    </Stack>
  );
}
