/**
 * Harmony Team Grid Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, SimpleGrid, Container, Avatar } from '@chakra-ui/react';
import { harmonyColors } from '../tokens';

interface TeamMember {
  name: string;
  role?: string;
  avatar?: string;
  bio?: string;
}

interface TeamGridViewProps {
  title?: string;
  subtitle?: string;
  members?: TeamMember[];
}

export function TeamGridView({ title, subtitle, members = [] }: TeamGridViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.cream}>
      <Container maxW="container.xl">
        <VStack gap={10}>
          {(title || subtitle) && (
            <VStack gap={4} textAlign="center">
              {title && (
                <Heading
                  as="h2"
                  fontFamily="'Playfair Display', Georgia, serif"
                  fontSize={{ base: '2xl', md: '4xl' }}
                  fontWeight="400"
                  color={harmonyColors.charcoal}
                >
                  {title}
                </Heading>
              )}
              {subtitle && (
                <Text fontSize="lg" color={harmonyColors.warmGray} maxW="xl">
                  {subtitle}
                </Text>
              )}
            </VStack>
          )}

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8} w="100%">
            {members.map((member, index) => (
              <VStack
                key={index}
                bg={harmonyColors.white}
                p={6}
                borderRadius="2xl"
                gap={4}
                boxShadow="sm"
              >
                <Avatar.Root size="2xl">
                  <Avatar.Image src={member.avatar} />
                  <Avatar.Fallback>{member.name.charAt(0)}</Avatar.Fallback>
                </Avatar.Root>
                <VStack gap={1}>
                  <Text fontWeight="600" fontSize="lg" color={harmonyColors.charcoal}>
                    {member.name}
                  </Text>
                  {member.role && (
                    <Text fontSize="sm" color={harmonyColors.teal}>
                      {member.role}
                    </Text>
                  )}
                </VStack>
                {member.bio && (
                  <Text fontSize="sm" color={harmonyColors.warmGray} textAlign="center">
                    {member.bio}
                  </Text>
                )}
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
