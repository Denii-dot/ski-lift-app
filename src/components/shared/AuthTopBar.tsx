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
      px={6}
      py={4}
      zIndex={1000}
    >
      <Flex bg="white" px={3} py={1.5} borderRadius="lg" boxShadow="sm">
        <LanguageSwitcher />
      </Flex>
    </Flex>
  );
}
