"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Flex, Icon, Text, VStack } from "@chakra-ui/react";
import { CLIENT_NAV_ITEMS } from "@/config/client-nav";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

interface SidebarNavContentProps {
  onNavigate?: () => void;
}

export function SidebarNavContent({ onNavigate }: SidebarNavContentProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { t } = useLocale();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <Flex direction="column" h="full" minH={0}>
      <Box px={6} py={5} borderBottom="1px" borderColor="gray.100" flexShrink={0}>
        <Text fontWeight="bold" fontSize="lg" color="gray.800">
          {t("common.appName")}
        </Text>
        <Text fontSize="sm" color="gray.500" mt={0.5}>
          {t("common.appSubtitle")}
        </Text>
      </Box>

      <VStack
        align="stretch"
        spacing={1}
        px={3}
        py={4}
        flex={1}
        overflowY="auto"
      >
        {CLIENT_NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              style={{ textDecoration: "none" }}
            >
              <Flex
                align="center"
                gap={3}
                px={3}
                py={2.5}
                borderRadius="lg"
                position="relative"
                bg={active ? "blue.50" : "transparent"}
                color={active ? "blue.600" : "gray.600"}
                fontWeight={active ? "semibold" : "medium"}
                fontSize="sm"
                _hover={{ bg: active ? "blue.50" : "gray.50" }}
                transition="background 0.15s"
              >
                {active && (
                  <Box
                    position="absolute"
                    left={0}
                    top="50%"
                    transform="translateY(-50%)"
                    w="3px"
                    h="60%"
                    bg="blue.500"
                    borderRadius="full"
                  />
                )}
                <Icon as={item.icon} boxSize={5} flexShrink={0} />
                <Text noOfLines={1}>{t(item.labelKey)}</Text>
              </Flex>
            </Link>
          );
        })}
      </VStack>

      <Box
        px={6}
        py={5}
        borderTop="1px"
        borderColor="gray.100"
        flexShrink={0}
        bg="white"
      >
        <Text fontSize="xs" color="gray.400" mb={1}>
          {t("dashboard.loggedInAs")}
        </Text>
        <Text fontSize="sm" fontWeight="semibold" color="gray.800" noOfLines={1}>
          {user?.name ?? "Guest"}
        </Text>
        <Text fontSize="xs" color="gray.500">
          {user?.role ? t(`roles.${user.role}`) : ""}{" "}
          {t("dashboard.roleSuffix")}
        </Text>
      </Box>
    </Flex>
  );
}
