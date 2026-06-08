"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Avatar,
  Box,
  Collapse,
  Flex,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import {
  MdLogout,
  MdMenu,
  MdSearch,
} from "react-icons/md";
import { NotificationMenu } from "@/components/dashboard/layout/NotificationMenu";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

interface ClientTopBarProps {
  onMenuOpen: () => void;
}

export function ClientTopBar({ onMenuOpen }: ClientTopBarProps) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { t } = useLocale();
  const { isOpen: searchOpen, onToggle: toggleSearch } = useDisclosure();
  const [searchQuery, setSearchQuery] = useState("");

  const initial = user?.name?.charAt(0).toUpperCase() ?? "?";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <Box
      bg="white"
      borderBottom="1px"
      borderColor="gray.200"
      position="sticky"
      top={0}
      zIndex="sticky"
    >
      <Flex
        align="center"
        justify="space-between"
        px={{ base: 3, md: 8 }}
        py={{ base: 3, md: 4 }}
        gap={2}
      >
        <Flex align="center" gap={2} flex={1} minW={0}>
          <IconButton
            aria-label={t("dashboard.openMenu")}
            icon={<Icon as={MdMenu} boxSize={6} />}
            variant="ghost"
            display={{ base: "flex", lg: "none" }}
            onClick={onMenuOpen}
            flexShrink={0}
          />

          <InputGroup
            maxW={{ base: "none", md: "400px" }}
            flex={1}
            display={{ base: "none", md: "flex" }}
          >
            <InputLeftElement pointerEvents="none" h="full">
              <Icon as={MdSearch} color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder={t("common.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              borderRadius="full"
              bg="gray.50"
              border="1px"
              borderColor="gray.200"
              _focus={{ borderColor: "blue.300", boxShadow: "outline" }}
            />
          </InputGroup>

          <IconButton
            aria-label={t("common.search")}
            icon={<Icon as={MdSearch} boxSize={5} />}
            variant="ghost"
            display={{ base: "flex", md: "none" }}
            onClick={toggleSearch}
            flexShrink={0}
          />
        </Flex>

        <Flex align="center" gap={{ base: 1, md: 4 }} flexShrink={0}>
          <LanguageSwitcher />

          <Box position="relative">
            <NotificationMenu />
          </Box>

          <Avatar
            name={user?.name}
            size="sm"
            bg="blue.500"
            color="white"
            display={{ base: "flex", sm: "none" }}
          >
            {initial}
          </Avatar>

          <Flex align="center" gap={3} display={{ base: "none", sm: "flex" }}>
            <Box textAlign="right" display={{ base: "none", md: "block" }}>
              <Text fontSize="sm" fontWeight="semibold" color="gray.800">
                {user?.name}
              </Text>
              <Text fontSize="xs" color="gray.500">
                {user?.role ? t(`roles.${user.role}`) : ""}
              </Text>
            </Box>
            <Avatar name={user?.name} size="sm" bg="blue.500" color="white">
              {initial}
            </Avatar>
          </Flex>

          <IconButton
            aria-label={t("dashboard.logout")}
            icon={<Icon as={MdLogout} boxSize={5} />}
            variant="ghost"
            color="gray.600"
            size={{ base: "sm", md: "md" }}
            onClick={handleLogout}
          />
        </Flex>
      </Flex>

      <Collapse in={searchOpen} animateOpacity>
        <Box px={3} pb={3} display={{ base: "block", md: "none" }}>
          <InputGroup>
            <InputLeftElement pointerEvents="none" h="full">
              <Icon as={MdSearch} color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder={t("common.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              borderRadius="full"
              bg="gray.50"
              border="1px"
              borderColor="gray.200"
              size="md"
            />
          </InputGroup>
        </Box>
      </Collapse>
    </Box>
  );
}
