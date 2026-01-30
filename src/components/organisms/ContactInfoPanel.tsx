"use client";

import { Stack } from "@chakra-ui/react";
import { SectionHeader } from "../molecules";

interface ContactInfoPanelProps {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  color?: "dark" | "light";
}

export function ContactInfoPanel({
  eyebrow,
  title,
  children,
  color = "dark",
}: ContactInfoPanelProps) {
  return (
    <>
      <SectionHeader eyebrow={eyebrow} title={title} titleColor={color} />
      <Stack gap="6" mt="8">
        {children}
      </Stack>
    </>
  );
}
