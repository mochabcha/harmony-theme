/**
 * Harmony Footer Organism
 * 
 * Site footer with multiple columns and social links.
 * This component can be swapped via the theme system.
 */

'use client';

import React from 'react';
import { Box, Container, Flex, VStack, HStack, Text, SimpleGrid } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';
import { Logo } from '../atoms';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'linkedin' | 'twitter' | 'youtube';
  href: string;
}

export interface FooterProps {
  columns?: FooterColumn[];
  socialLinks?: SocialLink[];
  copyrightText?: string;
  logoHref?: string;
  tagline?: string;
}

const defaultColumns: FooterColumn[] = [
  {
    title: 'Find Care',
    links: [
      { label: 'Our Centres', href: '/our-centres' },
      { label: 'Book a Tour', href: '/book-a-tour' },
      { label: 'Start Enrolment', href: '/start-enrolment' },
    ],
  },
  {
    title: 'Programs',
    links: [
      { label: 'Learning Approach', href: '/our-learning-approach' },
      { label: 'Nutrition', href: '/nutrition' },
      { label: 'Environments', href: '/our-environments' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Events', href: '/events' },
      { label: 'FAQs', href: '/faqs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/our-story' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact-us' },
    ],
  },
];

const defaultSocialLinks: SocialLink[] = [
  { platform: 'facebook', href: 'https://facebook.com' },
  { platform: 'instagram', href: 'https://instagram.com' },
  { platform: 'linkedin', href: 'https://linkedin.com' },
];

const socialIcons: Record<string, string> = {
  facebook: 'f',
  instagram: '📷',
  linkedin: 'in',
  twitter: '𝕏',
  youtube: '▶',
};

export function Footer({
  columns = defaultColumns,
  socialLinks = defaultSocialLinks,
  copyrightText = `© ${new Date().getFullYear()} Harmony Early Education. All rights reserved.`,
  logoHref = '/',
  tagline = 'Nurturing young minds through play-based learning.',
}: FooterProps) {
  return (
    <Box as="footer" bg={harmonyColors.charcoal} color="white" py={{ base: 12, lg: 16 }}>
      <Container maxW="7xl">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 5 }} gap={8} mb={12}>
          {/* Brand Column */}
          <VStack align="flex-start" gap={4}>
            <Logo variant="text-only" href={logoHref} />
            <Text fontSize="sm" color="whiteAlpha.700" maxW="xs">
              {tagline}
            </Text>
            <HStack gap={3}>
              {socialLinks.map((social) => (
                <Link key={social.platform} href={social.href} target="_blank" rel="noopener noreferrer">
                  <Flex
                    w="10"
                    h="10"
                    borderRadius="full"
                    bg="whiteAlpha.200"
                    align="center"
                    justify="center"
                    _hover={{ bg: harmonyColors.teal }}
                    transition="all 0.2s"
                  >
                    <Text fontSize="sm">{socialIcons[social.platform]}</Text>
                  </Flex>
                </Link>
              ))}
            </HStack>
          </VStack>

          {/* Link Columns */}
          {columns.map((column) => (
            <VStack key={column.title} align="flex-start" gap={3}>
              <Text fontWeight="600" fontSize="sm" mb={2}>
                {column.title}
              </Text>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Text
                    fontSize="sm"
                    color="whiteAlpha.700"
                    _hover={{ color: harmonyColors.sage }}
                    transition="color 0.2s"
                  >
                    {link.label}
                  </Text>
                </Link>
              ))}
            </VStack>
          ))}
        </SimpleGrid>

        {/* Bottom Bar */}
        <Box borderTopWidth="1px" borderColor="whiteAlpha.200" pt={8}>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            justify="space-between"
            align={{ base: 'flex-start', md: 'center' }}
            gap={4}
          >
            <Text fontSize="xs" color="whiteAlpha.600">
              {copyrightText}
            </Text>
            <HStack gap={6}>
              <Link href="/privacy-policy">
                <Text fontSize="xs" color="whiteAlpha.600" _hover={{ color: 'white' }}>
                  Privacy Policy
                </Text>
              </Link>
              <Link href="/terms-of-service">
                <Text fontSize="xs" color="whiteAlpha.600" _hover={{ color: 'white' }}>
                  Terms of Service
                </Text>
              </Link>
            </HStack>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
