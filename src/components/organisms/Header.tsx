/**
 * Harmony Header Organism
 * 
 * Main navigation header with dropdown menus and mobile support.
 * This component can be swapped via the theme system.
 */

'use client';

import React, { useState } from 'react';
import { Box, Flex, Text, Container } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';
import { Button, NavLink, Logo } from '../atoms';

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface HeaderProps {
  navigation?: NavItem[];
  topBarLinks?: { label: string; href: string }[];
  ctaLabel?: string;
  ctaHref?: string;
  logoHref?: string;
}

const defaultNavigation: NavItem[] = [
  {
    label: 'Find Care',
    href: '/our-centres',
    children: [
      { label: 'Browse Centres', href: '/our-centres' },
      { label: 'Book a Tour', href: '/book-a-tour' },
      { label: 'Start Enrolment', href: '/start-enrolment' },
    ],
  },
  {
    label: 'Our Programs',
    href: '/our-learning-approach',
    children: [
      { label: 'Learning Approach', href: '/our-learning-approach' },
      { label: 'Nutrition & Meals', href: '/nutrition' },
    ],
  },
  {
    label: 'For Families',
    href: '/resources',
    children: [
      { label: 'Updates & News', href: '/updates' },
      { label: 'Events', href: '/events' },
      { label: 'Blog & Resources', href: '/blog' },
    ],
  },
];

const defaultTopBarLinks = [
  { label: 'Current Families', href: '/updates' },
  { label: 'Book Tour', href: '/book-a-tour' },
  { label: 'Contact', href: '/contact-us' },
];

export function Header({
  navigation = defaultNavigation,
  topBarLinks = defaultTopBarLinks,
  ctaLabel = 'Start Enrolment',
  ctaHref = '/start-enrolment',
  logoHref = '/',
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <Box as="header" position="sticky" top="0" zIndex="50" bg={harmonyColors.cream}>
      {/* Top Bar */}
      <Box bg={harmonyColors.charcoal} py="2" display={{ base: 'none', lg: 'block' }}>
        <Container maxW="7xl">
          <Flex justify="flex-end" gap="6">
            {topBarLinks.map((link) => (
              <NavLink key={link.href} href={link.href} variant="secondary" fontSize="xs">
                {link.label}
              </NavLink>
            ))}
          </Flex>
        </Container>
      </Box>

      {/* Main Navigation */}
      <Box borderBottomWidth="1px" borderColor={harmonyColors.lightGray}>
        <Container maxW="7xl">
          <Flex h="20" align="center" justify="space-between">
            {/* Logo */}
            <Logo variant="text-only" href={logoHref} />

            {/* Desktop Navigation */}
            <Flex as="nav" gap="8" display={{ base: 'none', lg: 'flex' }} align="center">
              {navigation.map((item) => (
                <Box
                  key={item.href}
                  position="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href={item.href}>
                    <Flex align="center" gap="1" py="2">
                      <Text
                        fontSize="sm"
                        color={harmonyColors.charcoal}
                        fontWeight="500"
                        _hover={{ color: harmonyColors.teal }}
                        transition="color 0.2s"
                      >
                        {item.label}
                      </Text>
                      {item.children && (
                        <Text fontSize="xs" color={harmonyColors.warmGray}>▼</Text>
                      )}
                    </Flex>
                  </Link>

                  {/* Dropdown */}
                  {item.children && activeDropdown === item.label && (
                    <Box
                      position="absolute"
                      top="100%"
                      left="0"
                      minW="220px"
                      pt="2"
                      zIndex="dropdown"
                    >
                      <Box
                        bg="white"
                        borderRadius="lg"
                        boxShadow="lg"
                        py="2"
                        borderWidth="1px"
                        borderColor={harmonyColors.lightGray}
                      >
                        {item.children.map((child) => (
                          <Box
                            key={child.href}
                            px="4"
                            py="2"
                            _hover={{ bg: harmonyColors.cream }}
                            transition="all 0.2s"
                          >
                            <NavLink href={child.href} variant="primary" fontSize="sm">
                              {child.label}
                            </NavLink>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              ))}
            </Flex>

            {/* CTA Button */}
            <Flex gap="3" display={{ base: 'none', lg: 'flex' }}>
              <Button href={ctaHref} variant="solid" colorScheme="teal">
                {ctaLabel}
              </Button>
            </Flex>

            {/* Mobile Menu Button */}
            <Box display={{ base: 'block', lg: 'none' }}>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <Text fontSize="xl">{mobileMenuOpen ? '✕' : '☰'}</Text>
              </button>
            </Box>
          </Flex>
        </Container>
      </Box>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <Box bg="white" borderBottomWidth="1px" borderColor={harmonyColors.lightGray} py="4">
          <Container maxW="7xl">
            {navigation.map((item) => (
              <Box key={item.href} py="2">
                <NavLink href={item.href} variant="primary" fontSize="md" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </NavLink>
                {item.children && (
                  <Box pl="4" mt="2">
                    {item.children.map((child) => (
                      <Box key={child.href} py="1">
                        <NavLink href={child.href} variant="primary" fontSize="sm" onClick={() => setMobileMenuOpen(false)}>
                          {child.label}
                        </NavLink>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            ))}
            <Box mt="4">
              <Button href={ctaHref} variant="solid" colorScheme="teal" fullWidth>
                {ctaLabel}
              </Button>
            </Box>
          </Container>
        </Box>
      )}
    </Box>
  );
}
