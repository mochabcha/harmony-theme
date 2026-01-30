/**
 * Harmony FeatureAccordion Molecule
 * 
 * Expandable accordion for FAQ/features.
 */

'use client';

import React, { useState } from 'react';
import { Box, Text, Flex } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface AccordionItem {
  title: string;
  content: string;
}

export interface FeatureAccordionProps {
  items: AccordionItem[];
  defaultIndex?: number;
}

export function FeatureAccordion({ items, defaultIndex = -1 }: FeatureAccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultIndex);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <Box>
      {items.map((item, index) => (
        <Box
          key={index}
          borderTopWidth="1px"
          borderColor={harmonyColors.lightGray}
          _last={{ borderBottomWidth: '1px' }}
        >
          <Flex
            as="button"
            w="full"
            py="5"
            justify="space-between"
            align="center"
            onClick={() => toggleItem(index)}
            cursor="pointer"
            _hover={{ color: harmonyColors.teal }}
            transition="color 0.2s"
          >
            <Text
              fontFamily="var(--font-body)"
              fontSize={{ base: 'md', md: 'lg' }}
              fontWeight="400"
              textAlign="left"
            >
              {item.title}
            </Text>
            <Text
              transform={openIndex === index ? 'rotate(180deg)' : 'rotate(0)'}
              transition="transform 0.2s"
            >
              ▼
            </Text>
          </Flex>
          {openIndex === index && (
            <Box
              overflow="hidden"
              pb="5"
            >
              <Text
                color={harmonyColors.warmGray}
                fontSize="sm"
                lineHeight="1.7"
              >
                {item.content}
              </Text>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
}
