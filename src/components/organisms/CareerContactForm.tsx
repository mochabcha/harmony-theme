"use client";

import { Box, Stack, Grid, Input, Textarea } from "@chakra-ui/react";
import { DisplayHeading, Button } from "../atoms";

interface FormField {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  placeholder: string;
  required?: boolean;
}

interface CareerContactFormProps {
  title: string;
  fields: FormField[];
  submitLabel: string;
}

export function CareerContactForm({ title, fields, submitLabel }: CareerContactFormProps) {
  const gridFields = fields.filter(f => f.name === 'firstName' || f.name === 'lastName');
  const otherFields = fields.filter(f => f.name !== 'firstName' && f.name !== 'lastName');

  return (
    <Box bg="white" p={{ base: "6", md: "10" }} borderRadius="card" boxShadow="sm" maxW="2xl" mx="auto">
      <DisplayHeading as="h2" size="xs" mb="6">
        {title}
      </DisplayHeading>
      <Stack gap="4" as="form">
        {gridFields.length > 0 && (
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="4">
            {gridFields.map((field) => (
              <Input
                key={field.name}
                type={field.type || "text"}
                placeholder={field.placeholder}
                borderColor="harmony.lightGray"
                borderRadius="lg"
              />
            ))}
          </Grid>
        )}
        {otherFields.map((field) => {
          if (field.type === 'textarea') {
            return (
              <Textarea
                key={field.name}
                placeholder={field.placeholder}
                rows={4}
                borderColor="harmony.lightGray"
                borderRadius="lg"
              />
            );
          }
          return (
            <Input
              key={field.name}
              type={field.type || "text"}
              placeholder={field.placeholder}
              borderColor="harmony.lightGray"
              borderRadius="lg"
            />
          );
        })}
        <Button type="submit" variant="solid" colorScheme="teal">
          {submitLabel}
        </Button>
      </Stack>
    </Box>
  );
}
