"use client";

import { Box, Flex, useDisclosure } from "@chakra-ui/react";
import { useLocale } from "@/context/LocaleContext";
import { ClientSidebar } from "./ClientSidebar";
import { ClientTopBar } from "./ClientTopBar";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = useLocale();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Flex minH="100vh" bg="gray.50" key={locale} overflow="hidden">
      <ClientSidebar />
      <MobileNavDrawer isOpen={isOpen} onClose={onClose} />

      <Flex direction="column" flex={1} minW={0} w="full">
        <ClientTopBar onMenuOpen={onOpen} />
        <Box
          as="main"
          flex={1}
          p={{ base: 3, sm: 4, md: 8 }}
          overflowX="hidden"
          overflowY="auto"
          pb={{ base: 6, md: 8 }}
        >
          {children}
        </Box>
      </Flex>
    </Flex>
  );
}
