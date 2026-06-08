"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Box,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  VStack,
} from "@chakra-ui/react";
import { MdNotifications } from "react-icons/md";
import { useLocale } from "@/context/LocaleContext";
import { fetchNotifications, markNotificationsRead } from "@/lib/api/client";
import type { Notification } from "@/types/client";

function notificationText(
  item: Notification,
  t: (key: string, vars?: Record<string, string>) => string
) {
  const type = t(`pass.types.${item.typeKey}`);
  if (item.kind === "pass_purchased") {
    return t("notifications.passPurchased", {
      type,
      from: item.validFrom,
      to: item.validUntil,
      id: item.passId,
    });
  }
  return t("notifications.passLost", {
    type,
    id: item.passId,
    from: item.validFrom,
    to: item.validUntil,
  });
}

export function NotificationMenu() {
  const { t } = useLocale();
  const [items, setItems] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchNotifications();
      setItems(data.items);
      setUnreadCount(data.unreadCount);
    } catch {
      setItems([]);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const handler = () => {
      void load();
    };
    window.addEventListener("notifications:refresh", handler);
    return () => window.removeEventListener("notifications:refresh", handler);
  }, [load]);

  const handleOpen = async () => {
    try {
      const data = await fetchNotifications();
      setItems(data.items);
      setUnreadCount(data.unreadCount);
      if (data.unreadCount > 0) {
        await markNotificationsRead();
        setUnreadCount(0);
        setItems(data.items.map((item) => ({ ...item, read: true })));
      }
    } catch {
      setItems([]);
      setUnreadCount(0);
    }
  };

  return (
    <Box position="relative" display="inline-block">
      <Menu onOpen={handleOpen}>
      <MenuButton
        as={IconButton}
        aria-label={t("dashboard.notifications")}
        icon={<Icon as={MdNotifications} boxSize={5} />}
        variant="ghost"
        color="gray.600"
        size={{ base: "sm", md: "md" }}
      />
      {unreadCount > 0 && (
        <Box
          position="absolute"
          top={1}
          right={1}
          minW="18px"
          h="18px"
          px={1}
          bg="red.500"
          color="white"
          borderRadius="full"
          fontSize="10px"
          fontWeight="bold"
          display="flex"
          alignItems="center"
          justifyContent="center"
          pointerEvents="none"
        >
          {unreadCount > 9 ? "9+" : unreadCount}
        </Box>
      )}
      <MenuList maxW="320px" py={2}>
        <Box px={4} pb={2}>
          <Text fontWeight="semibold" fontSize="sm" color="gray.800">
            {t("notifications.title")}
          </Text>
        </Box>
        {loading && items.length === 0 ? (
          <MenuItem isDisabled>{t("common.loading")}</MenuItem>
        ) : items.length === 0 ? (
          <MenuItem isDisabled>{t("notifications.empty")}</MenuItem>
        ) : (
          <VStack align="stretch" spacing={0} maxH="320px" overflowY="auto">
            {items.map((item) => (
              <MenuItem
                key={item.id}
                whiteSpace="normal"
                alignItems="flex-start"
                bg={item.read ? "white" : "blue.50"}
              >
                <Text fontSize="sm" color="gray.700">
                  {notificationText(item, t)}
                </Text>
              </MenuItem>
            ))}
          </VStack>
        )}
      </MenuList>
    </Menu>
    </Box>
  );
}
