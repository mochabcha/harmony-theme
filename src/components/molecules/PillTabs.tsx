/**
 * Harmony PillTabs Molecule
 * 
 * Pill-shaped tab navigation component.
 */

'use client';

import React, { useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface PillTabsProps {
  tabs: TabItem[];
  defaultTab?: string;
}

export function PillTabs({ tabs, defaultTab }: PillTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <Box>
      <Flex
        gap="2"
        p="1"
        bg="gray.100"
        borderRadius="full"
        width="fit-content"
        mx="auto"
        mb="8"
      >
        {tabs.map((tab) => (
          <Box
            key={tab.id}
            as="button"
            onClick={() => setActiveTab(tab.id)}
            px="6"
            py="3"
            borderRadius="full"
            bg={activeTab === tab.id ? harmonyColors.teal : 'transparent'}
            color={activeTab === tab.id ? 'white' : harmonyColors.charcoal}
            fontWeight="500"
            fontSize="sm"
            transition="all 0.2s"
            _hover={{
              bg: activeTab === tab.id ? harmonyColors.teal : 'gray.200',
            }}
          >
            <Text>{tab.label}</Text>
          </Box>
        ))}
      </Flex>

      <Box>{activeContent}</Box>
    </Box>
  );
}
