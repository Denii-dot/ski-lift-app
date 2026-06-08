"use client";

import { Box, Center, Spinner, Text } from "@chakra-ui/react";
import { useLocale } from "@/context/LocaleContext";

export function DataLoading({ label }: { label?: string }) {
  return (
    <Center minH="200px" py={10}>
      <Spinner color="blue.500" mr={3} />
      {label && (
        <Text color="gray.500" fontSize="sm">
          {label}
        </Text>
      )}
    </Center>
  );
}

export function DataError({ message }: { message: string }) {
  const { t } = useLocale();
  const isNetworkError =
    message.includes("fetch") ||
    message.includes("Failed") ||
    message.includes("Network");

  return (
    <Center minH="200px" py={10} px={4}>
      <Box textAlign="center" maxW="480px">
        <Text color="red.500" fontSize="sm" fontWeight="medium">
          {message}
        </Text>
        {isNetworkError && (
          <Text color="gray.500" fontSize="sm" mt={2}>
            {t("common.backendHint")}
          </Text>
        )}
      </Box>
    </Center>
  );
}
