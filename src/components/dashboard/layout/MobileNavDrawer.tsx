"use client";

import {
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
} from "@chakra-ui/react";
import { SidebarNavContent } from "./SidebarNavContent";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavDrawer({ isOpen, onClose }: MobileNavDrawerProps) {
  return (
    <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="xs">
      <DrawerOverlay />
      <DrawerContent maxW="280px">
        <DrawerCloseButton top={3} right={3} />
        <DrawerBody p={0}>
          <SidebarNavContent onNavigate={onClose} />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
