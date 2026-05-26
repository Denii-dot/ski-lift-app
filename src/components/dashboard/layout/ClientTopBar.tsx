"use client";

import { useRouter } from "next/navigation";
import {
  Avatar,
  Box,
  Flex,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
} from "@chakra-ui/react";
import { MdLogout, MdNotifications, MdSearch } from "react-icons/md";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

export function ClientTopBar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { t } = useLocale();

  const initial = user?.name?.charAt(0).toUpperCase() ?? "?";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <Flex
      align="center"
      justify="space-between"
      px={{ base: 4, md: 8 }}
      py={4}
      bg="white"
      borderBottom="1px"
      borderColor="gray.200"
      gap={4}
    >
      <InputGroup maxW="400px" flex={1}>
        <InputLeftElement pointerEvents="none" h="full">
          <Icon as={MdSearch} color="gray.400" />
        </InputLeftElement>
        <Input
          placeholder={t("common.search")}
          borderRadius="full"
          bg="gray.50"
          border="1px"
          borderColor="gray.200"
          _focus={{ borderColor: "blue.300", boxShadow: "outline" }}
        />
      </InputGroup>

      <Flex align="center" gap={{ base: 2, md: 4 }} flexShrink={0}>
        <LanguageSwitcher />

        <Box position="relative">
          <IconButton
            aria-label={t("dashboard.notifications")}
            icon={<Icon as={MdNotifications} boxSize={5} />}
            variant="ghost"
            color="gray.600"
          />
          <Box
            position="absolute"
            top={2}
            right={2}
            w={2}
            h={2}
            bg="red.500"
            borderRadius="full"
          />
        </Box>

        <Flex align="center" gap={3} display={{ base: "none", sm: "flex" }}>
          <Box textAlign="right">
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
          onClick={handleLogout}
        />
      </Flex>
    </Flex>
  );
}
