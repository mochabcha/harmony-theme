"use client";

import { Grid, GridItem, Box, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import { MapPin, Phone, Clock, Users } from "lucide-react";

interface CentreInfoGridProps {
  address: string;
  phone: string;
  openingHours: string;
  capacity?: number;
  labels: {
    address: string;
    phone: string;
    openingHours: string;
    capacity: string;
    capacitySuffix: string;
  };
}

export function CentreInfoGrid({ 
  address, 
  phone, 
  openingHours, 
  capacity,
  labels 
}: CentreInfoGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap="6">
      <GridItem>
        <Box bg="white" p="6" borderRadius="card" h="full">
          <Flex align="center" gap="3" mb="3">
            <MapPin size={20} color="#1A9BA3" />
            <Text fontWeight="600" color="harmony.charcoal">{labels.address}</Text>
          </Flex>
          <Link href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`} target="_blank">
            <Text fontSize="sm" color="harmony.warmGray" _hover={{ color: "harmony.teal" }}>
              {address}
            </Text>
          </Link>
        </Box>
      </GridItem>
      <GridItem>
        <Box bg="white" p="6" borderRadius="card" h="full">
          <Flex align="center" gap="3" mb="3">
            <Phone size={20} color="#1A9BA3" />
            <Text fontWeight="600" color="harmony.charcoal">{labels.phone}</Text>
          </Flex>
          <Link href={`tel:${phone}`}>
            <Text fontSize="sm" color="harmony.warmGray" _hover={{ color: "harmony.teal" }}>
              {phone}
            </Text>
          </Link>
        </Box>
      </GridItem>
      <GridItem>
        <Box bg="white" p="6" borderRadius="card" h="full">
          <Flex align="center" gap="3" mb="3">
            <Clock size={20} color="#1A9BA3" />
            <Text fontWeight="600" color="harmony.charcoal">{labels.openingHours}</Text>
          </Flex>
          <Text fontSize="sm" color="harmony.warmGray">
            {openingHours}
          </Text>
        </Box>
      </GridItem>
      {capacity && (
        <GridItem>
          <Box bg="white" p="6" borderRadius="card" h="full">
            <Flex align="center" gap="3" mb="3">
              <Users size={20} color="#1A9BA3" />
              <Text fontWeight="600" color="harmony.charcoal">{labels.capacity}</Text>
            </Flex>
            <Text fontSize="sm" color="harmony.warmGray">
              {capacity} {labels.capacitySuffix}
            </Text>
          </Box>
        </GridItem>
      )}
    </Grid>
  );
}
