"use client";

import { Box, Flex, Text } from "@chakra-ui/react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/i18n/translations";

const LOCALES: Locale[] = ["pl", "en"];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <Flex
      align="center"
      gap={1}
      fontSize="sm"
      fontWeight="semibold"
      userSelect="none"
      role="group"
      aria-label="Language"
    >
      {LOCALES.map((code, index) => (
        <Flex key={code} align="center" gap={1}>
          {index > 0 && (
            <Text color="gray.300" fontWeight="normal" px={0.5} aria-hidden>
              |
            </Text>
          )}
          <Box
            as="button"
            type="button"
            onClick={() => setLocale(code)}
            px={1}
            py={0.5}
            lineHeight="short"
            fontSize="sm"
            fontWeight="semibold"
            textTransform="uppercase"
            cursor="pointer"
            border="none"
            bg="transparent"
            color={locale === code ? "blue.500" : "gray.500"}
            _hover={{
              color: locale === code ? "blue.600" : "gray.700",
            }}
            aria-pressed={locale === code}
            aria-label={code === "pl" ? "Polski" : "English"}
          >
            {code}
          </Box>
        </Flex>
      ))}
    </Flex>
  );
}
