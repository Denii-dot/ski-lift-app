import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import type { IconType } from "react-icons";

interface StatCardProps {
  label: string;
  value: string;
  icon: IconType;
  iconBg: string;
  iconColor?: string;
}

export function StatCard({
  label,
  value,
  icon,
  iconBg,
  iconColor = "white",
}: StatCardProps) {
  return (
    <Box bg="white" p={5} borderRadius="xl" boxShadow="sm" border="1px" borderColor="gray.100">
      <Flex justify="space-between" align="flex-start">
        <Box>
          <Text fontSize="sm" color="gray.500" mb={1}>
            {label}
          </Text>
          <Text fontSize="2xl" fontWeight="bold" color="gray.800">
            {value}
          </Text>
        </Box>
        <Flex
          w="44px"
          h="44px"
          borderRadius="lg"
          bg={iconBg}
          align="center"
          justify="center"
          flexShrink={0}
        >
          <Icon as={icon} boxSize={5} color={iconColor} />
        </Flex>
      </Flex>
    </Box>
  );
}
