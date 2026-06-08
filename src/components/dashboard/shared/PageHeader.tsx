import { Box, Flex, Heading, Text, type FlexProps } from "@chakra-ui/react";

interface PageHeaderProps extends FlexProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  action,
  ...flexProps
}: PageHeaderProps) {
  return (
    <Flex
      justify="space-between"
      align={{ base: "stretch", md: "center" }}
      direction={{ base: "column", md: "row" }}
      gap={4}
      mb={{ base: 5, md: 8 }}
      {...flexProps}
    >
      <Box minW={0}>
        <Heading
          size={{ base: "md", md: "lg" }}
          color="gray.800"
          fontWeight="bold"
        >
          {title}
        </Heading>
        {subtitle && (
          <Text color="gray.500" fontSize="sm" mt={1}>
            {subtitle}
          </Text>
        )}
      </Box>
      {action && (
        <Box w={{ base: "full", md: "auto" }} flexShrink={0}>
          {action}
        </Box>
      )}
    </Flex>
  );
}
