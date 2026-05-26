"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Center, Spinner, Text } from "@chakra-ui/react";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuth();
  const { t } = useLocale();

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/");
    }
  }, [isReady, isAuthenticated, router]);

  if (!isReady) {
    return (
      <Center minH="100vh" bg="gray.50">
        <Spinner color="blue.500" />
      </Center>
    );
  }

  if (!isAuthenticated) {
    return (
      <Center minH="100vh" bg="gray.50">
        <Text color="gray.500">{t("common.redirecting")}</Text>
      </Center>
    );
  }

  return <>{children}</>;
}
