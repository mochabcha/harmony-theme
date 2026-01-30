"use client";

import { Box, Stack, Flex, Text } from "@chakra-ui/react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { DisplayHeading } from "../atoms";

interface EventDetailsPanelProps {
  title: string;
  date: string;
  time: string;
  endTime?: string;
  location: string;
  capacity?: number;
  spotsRemaining?: number;
  labels: {
    date: string;
    time: string;
    location: string;
    capacity: string;
    spotsRemaining: string;
    spotsOf: string;
    spots: string;
  };
}

export function EventDetailsPanel({
  title,
  date,
  time,
  endTime,
  location,
  capacity,
  spotsRemaining,
  labels,
}: EventDetailsPanelProps) {
  return (
    <Box bg="white" p="6" borderRadius="card" boxShadow="sm">
      <DisplayHeading as="h3" size="xs" mb="4">
        {title}
      </DisplayHeading>
      <Stack gap="4">
        <Flex align="center" gap="3">
          <Box p="2" bg="harmony.creamDark" borderRadius="lg">
            <Calendar size={18} color="#1A9BA3" />
          </Box>
          <Box>
            <Text fontSize="sm" color="harmony.warmGray">{labels.date}</Text>
            <Text fontWeight="500" color="harmony.charcoal">{date}</Text>
          </Box>
        </Flex>
        <Flex align="center" gap="3">
          <Box p="2" bg="harmony.creamDark" borderRadius="lg">
            <Clock size={18} color="#1A9BA3" />
          </Box>
          <Box>
            <Text fontSize="sm" color="harmony.warmGray">{labels.time}</Text>
            <Text fontWeight="500" color="harmony.charcoal">
              {time}{endTime && ` - ${endTime}`}
            </Text>
          </Box>
        </Flex>
        <Flex align="center" gap="3">
          <Box p="2" bg="harmony.creamDark" borderRadius="lg">
            <MapPin size={18} color="#1A9BA3" />
          </Box>
          <Box>
            <Text fontSize="sm" color="harmony.warmGray">{labels.location}</Text>
            <Text fontWeight="500" color="harmony.charcoal">{location}</Text>
          </Box>
        </Flex>
        {capacity && (
          <Flex align="center" gap="3">
            <Box p="2" bg="harmony.creamDark" borderRadius="lg">
              <Users size={18} color="#1A9BA3" />
            </Box>
            <Box>
              <Text fontSize="sm" color="harmony.warmGray">{labels.capacity}</Text>
              <Text fontWeight="500" color="harmony.charcoal">
                {spotsRemaining !== undefined 
                  ? `${spotsRemaining} ${labels.spotsRemaining} ${labels.spotsOf} ${capacity}`
                  : `${capacity} ${labels.spots}`
                }
              </Text>
            </Box>
          </Flex>
        )}
      </Stack>
    </Box>
  );
}
