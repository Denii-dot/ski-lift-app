"use client";

import { Box, Flex } from "@chakra-ui/react";
import { useLocale } from "@/context/LocaleContext";
import { ClientSidebar } from "./ClientSidebar";
import { ClientTopBar } from "./ClientTopBar";

export function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = useLocale();

  return (
    <Flex minH="100vh" bg="gray.50" key={locale}>
      <ClientSidebar />
      <Flex direction="column" flex={1} minW={0}>
        <ClientTopBar />
        <Box as="main" flex={1} p={{ base: 4, md: 8 }} overflowX="auto">
          {children}
        </Box>
      </Flex>
    </Flex>
  );
}
