/**
 * Harmony CtaSection Organism
 * 
 * Call-to-action section with header and buttons.
 */

'use client';

import React from 'react';
import { Box, Flex } from '@chakra-ui/react';
import { Section, Button } from '../atoms';
import { SectionHeader } from '../molecules';

export interface CtaButton {
  label: string;
  href: string;
  variant?: 'solid' | 'outline' | 'ghost';
}

export interface CtaSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCta: CtaButton;
  secondaryCta?: CtaButton;
  bg?: 'cream' | 'sage' | 'white';
  align?: 'left' | 'center';
}

export function CtaSection({ 
  eyebrow, 
  title, 
  description,
  primaryCta, 
  secondaryCta,
  bg = 'cream',
  align = 'center',
}: CtaSectionProps) {
  const color = bg === 'sage' ? 'light' : 'dark';
  
  return (
    <Section bg={bg}>
      <Box textAlign={align}>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          align={align}
          titleColor={color}
        />
        <Flex 
          gap="4" 
          justify={align === 'center' ? 'center' : 'flex-start'} 
          mt="8" 
          flexWrap="wrap"
        >
          <Button 
            href={primaryCta.href} 
            variant={primaryCta.variant || 'solid'} 
            colorScheme="teal"
          >
            {primaryCta.label}
          </Button>
          {secondaryCta && (
            <Button 
              href={secondaryCta.href} 
              variant={secondaryCta.variant || 'outline'} 
              colorScheme="teal"
            >
              {secondaryCta.label}
            </Button>
          )}
        </Flex>
      </Box>
    </Section>
  );
}
