"use client";

import { Box, Flex, Container } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { Phone, Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, NavLink, Logo, IconButton } from "../atoms";

export interface FloatingHeaderNavItem {
  label: string;
  href: string;
  children?: FloatingHeaderNavItem[];
}

export interface FloatingHeaderCtaButtons {
  primary: { label: string; href: string };
  phone: { href: string };
}

export interface FloatingHeaderProps {
  mainNavigation?: FloatingHeaderNavItem[];
  topBarLinks?: { label: string; href: string }[];
  ctaButtons?: FloatingHeaderCtaButtons;
}

const defaultNavigation: FloatingHeaderNavItem[] = [];
const defaultTopBarLinks: { label: string; href: string }[] = [];
const defaultCtaButtons: FloatingHeaderCtaButtons = {
  primary: { label: "Get Started", href: "/contact" },
  phone: { href: "tel:+1234567890" },
};

export function FloatingHeader({
  mainNavigation = defaultNavigation,
  topBarLinks = defaultTopBarLinks,
  ctaButtons = defaultCtaButtons,
}: FloatingHeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
          }}
        >
          <Box as="header" px={{ base: "0", lg: "0" }}>
            {/* Desktop Navigation Container - Content Width */}
            <Container maxW="7xl" display={{ base: "none", lg: "block" }} px="8">
              {/* Top Bar - Transparent with underlined links (desktop only) */}
              <Flex justify="flex-end" gap="6" align="center" py="2">
                {topBarLinks.map((link) => (
                  <NavLink key={link.href} href={link.href} variant="underlined" fontSize="xs">
                    {link.label}
                  </NavLink>
                ))}
                <IconButton icon={Search} variant="outline" colorScheme="charcoal" size="sm" ariaLabel="Search" />
              </Flex>

              {/* Main Navigation - Right-aligned */}
              <Flex 
                justify="flex-end" 
                position="relative" 
                h="70px"
              >
                {/* Nav Pill */}
                <Flex
                  as="nav"
                  position="relative"
                  h="70px"
                  w="auto"
                  minW="65vw"
                  align="center"
                  justify="flex-end"
                  pl="80px"
                  pr="6"
                  gap="6"
                  borderRadius="35px"
                  css={{
                    background: "linear-gradient(121deg, rgba(255, 255, 255, 0.52) 35%, rgba(255, 255, 255, 0.61) 97%)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                  }}
                >
                  {/* Logo - Absolutely positioned on the left edge of the pill */}
                  <Box
                    position="absolute"
                    left="-60px"
                    top="50%"
                    transform="translateY(-50%)"
                    zIndex="10"
                  >
                    <Logo variant="circle" size="md" />
                  </Box>

                  {/* Desktop Navigation with Dropdowns */}
                  <Flex gap="6" align="center">
                    {mainNavigation.map((item) => (
                      <Box
                        key={item.href}
                        position="relative"
                        onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <Box py="2">
                          <NavLink href={item.href} variant="primary" fontSize="sm">
                            {item.label}
                          </NavLink>
                        </Box>

                        {/* Dropdown Menu */}
                        {item.children && activeDropdown === item.label && (
                          <Box
                            position="absolute"
                            top="100%"
                            left="0"
                            pt="2"
                            zIndex="60"
                          >
                            <Box
                              bg="white"
                              borderRadius="xl"
                              boxShadow="lg"
                              py="3"
                              px="2"
                              minW="200px"
                              css={{
                                backdropFilter: "blur(20px) saturate(180%)",
                                backgroundColor: "rgba(255, 255, 255, 0.95)",
                              }}
                            >
                              {item.children.map((child) => (
                                <Box
                                  key={child.href}
                                  px="4"
                                  py="2"
                                  borderRadius="lg"
                                  _hover={{ bg: "gray.50" }}
                                  transition="background 0.2s"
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

                  {/* CTA Buttons - Desktop */}
                  <Flex gap="3" align="center">
                    <Button
                      href={ctaButtons.primary.href}
                      variant="solid"
                      colorScheme="teal"
                      size="sm"
                    >
                      {ctaButtons.primary.label}
                    </Button>
                    <IconButton icon={Phone} href={ctaButtons.phone.href} variant="solid" colorScheme="teal" size="md" ariaLabel="Call us" />
                  </Flex>
                </Flex>
              </Flex>
            </Container>
          </Box>

          {/* Mobile Navigation - Full Width on Mobile */}
          <Flex 
            display={{ base: "flex", lg: "none" }}
            justify="space-between" 
            position="relative" 
            h="56px"
            px="4"
            py="6"
            pl="14"
          >
            {/* Nav Pill */}
            <Flex
              as="nav"
              position="relative"
              h="56px"
              w="100%"
              align="center"
              justify="flex-end"
              pl="70px"
              pr="4"
              gap="6"
              borderRadius="28px"
              css={{
                background: "linear-gradient(121deg, rgba(255, 255, 255, 0.52) 35%, rgba(255, 255, 255, 0.61) 97%)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              {/* Logo - Absolutely positioned on the left edge of the pill */}
              <Box
                position="absolute"
                left="-40px"
                top="50%"
                transform="translateY(-50%)"
                zIndex="10"
              >
                <Logo variant="circle" size="sm" />
              </Box>

              {/* Mobile Menu Button */}
              <Flex gap="3" align="center">
                <IconButton icon={Phone} href={ctaButtons.phone.href} variant="solid" colorScheme="teal" size="md" ariaLabel="Call us" />
                <Box
                  as="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  p="2"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </Box>
              </Flex>
            </Flex>
          </Flex>

          {/* Full Screen Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: "#FAF8F5",
                  zIndex: 40,
                  overflowY: "auto",
                }}
              >
                {/* Close Button Header */}
                <Flex justify="flex-end" px="2" py="2" position="sticky" top="0" bg="#FAF8F5" zIndex="50">
                  <Box
                    as="button"
                    onClick={() => setMobileMenuOpen(false)}
                    p="2"
                    display="flex"
                    alignItems="center"
                    justifyContent="flex-end"
                  >
                    <X size={28} />
                  </Box>
                </Flex>

                <Box px="6">
                  {/* Secondary Nav Links */}
                  <Flex gap="4" mb="8" flexWrap="wrap">
                    {topBarLinks.map((link) => (
                      <NavLink key={link.href} href={link.href} variant="underlined" fontSize="sm" onClick={() => setMobileMenuOpen(false)}>
                        {link.label}
                      </NavLink>
                    ))}
                  </Flex>

                  {/* Main Navigation - Two Column Layout */}
                  <Flex direction="row" gap="8" mb="10" flexWrap="wrap">
                    {mainNavigation.map((item) => (
                      <Box key={item.href} flex="1 1 calc(50% - 16px)" minWidth="150px">
                        <Box mb={item.children ? "3" : "0"}>
                          <NavLink href={item.href} variant="primary" fontSize="lg" onClick={() => setMobileMenuOpen(false)}>
                            {item.label}
                          </NavLink>
                        </Box>
                        {item.children && (
                          <Flex direction="column" gap="2">
                            {item.children.map((child) => (
                              <NavLink key={child.href} href={child.href} variant="primary" fontSize="sm" onClick={() => setMobileMenuOpen(false)}>
                                {child.label}
                              </NavLink>
                            ))}
                          </Flex>
                        )}
                      </Box>
                    ))}
                  </Flex>

                  {/* CTA Button - Full Width */}
                  <Box w="100%">
                    <Button
                      href={ctaButtons.primary.href}
                      variant="solid"
                      colorScheme="teal"
                      size="lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {ctaButtons.primary.label}
                    </Button>
                  </Box>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
