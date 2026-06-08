"use client";

import { Flex } from "@chakra-ui/react";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function AuthTopBar() {
  return (
    <Flex
      position="fixed"
      top={0}
      left={0}
      right={0}
      justify="flex-end"
      px={{ base: 3, md: 6 }}
      py={{ base: 3, md: 4 }}
      zIndex={1000}
      pointerEvents="none"
    >
      <Flex
        pointerEvents="auto"
        bg="white"
        px={3}
        py={1.5}
        borderRadius="lg"
        boxShadow="sm"
      >
        <LanguageSwitcher />
      </Flex>
    </Flex>
  );
}
