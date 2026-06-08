"use client";

import { Box } from "@chakra-ui/react";
import { SidebarNavContent } from "./SidebarNavContent";

export function ClientSidebar() {
  return (
    <Box
      as="nav"
      w="250px"
      minH="100vh"
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      display={{ base: "none", lg: "flex" }}
      flexDirection="column"
      flexShrink={0}
    >
      <SidebarNavContent />
    </Box>
  );
}
