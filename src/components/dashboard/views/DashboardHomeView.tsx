"use client";

import Link from "next/link";
import {
  Box,
  Flex,
  Heading,
  Link as ChakraLink,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  MdAccessTime,
  MdConfirmationNumber,
  MdShowChart,
  MdAttachMoney,
} from "react-icons/md";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { StatCard } from "@/components/dashboard/shared/StatCard";
import { PassGradientCard } from "@/components/dashboard/shared/PassGradientCard";
import { DataError, DataLoading } from "@/components/dashboard/shared/DataState";
import { useApiData } from "@/hooks/useApiData";
import { fetchDashboard } from "@/lib/api/client";
import { formatCurrency } from "@/types/client";

export function DashboardHomeView() {
  const { user } = useAuth();
  const { t } = useLocale();
  const { data, loading, error } = useApiData(fetchDashboard, []);

  if (loading) return <DataLoading />;
  if (error || !data) return <DataError message={error ?? "No data"} />;

  return (
    <Box>
      <Box mb={{ base: 5, md: 8 }}>
        <Heading
          size={{ base: "md", md: "lg" }}
          color="gray.800"
          fontWeight="bold"
        >
          {t("dashboard.welcome", { name: user?.name ?? "" })}
        </Heading>
        <Text color="gray.500" fontSize="sm" mt={1}>
          {t("dashboard.overview")}
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} spacing={4} mb={8}>
        <StatCard
          label={t("dashboard.activePasses")}
          value={String(data.stats.activePasses)}
          icon={MdConfirmationNumber}
          iconBg="blue.500"
        />
        <StatCard
          label={t("dashboard.totalSpent")}
          value={formatCurrency(data.stats.totalSpent)}
          icon={MdAttachMoney}
          iconBg="green.500"
        />
        <StatCard
          label={t("dashboard.ridesThisMonth")}
          value={String(data.stats.ridesThisMonth)}
          icon={MdShowChart}
          iconBg="purple.500"
        />
        <StatCard
          label={t("dashboard.operationalRides")}
          value={String(data.stats.operationalRides)}
          icon={MdAccessTime}
          iconBg="teal.500"
        />
      </SimpleGrid>

      {data.activePass && (
        <Box
          bg="white"
          p={{ base: 4, md: 6 }}
          borderRadius="xl"
          boxShadow="sm"
          border="1px"
          borderColor="gray.100"
          mb={8}
          overflow="hidden"
        >
          <Text fontWeight="semibold" color="gray.800" mb={4}>
            {t("dashboard.activePass")}
          </Text>
          <PassGradientCard pass={data.activePass} showActions />
        </Box>
      )}

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Box
          bg="white"
          p={6}
          borderRadius="xl"
          boxShadow="sm"
          border="1px"
          borderColor="gray.100"
        >
          <Flex justify="space-between" align="center" mb={4}>
            <Text fontWeight="semibold" color="gray.800">
              {t("dashboard.myPasses")}
            </Text>
            <ChakraLink
              as={Link}
              href="/dashboard/buy-pass"
              fontSize="sm"
              color="blue.500"
              fontWeight="medium"
              _hover={{ textDecoration: "underline" }}
            >
              {t("dashboard.buyNewPass")}
            </ChakraLink>
          </Flex>
          <VStack align="stretch" spacing={3}>
            {data.passes.slice(0, 2).map((pass) => (
              <Flex
                key={pass.id}
                justify="space-between"
                align="center"
                p={3}
                borderRadius="lg"
                bg="gray.50"
              >
                <Box>
                  <Text fontWeight="medium" fontSize="sm" color="gray.800">
                    {t(`pass.types.${pass.typeKey}`)}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {pass.id}
                  </Text>
                </Box>
                <Text
                  fontSize="xs"
                  fontWeight="medium"
                  textTransform="lowercase"
                  color={
                    pass.status === "active"
                      ? "green.600"
                      : pass.status === "lost"
                        ? "yellow.600"
                        : "gray.500"
                  }
                >
                  {t(`common.${pass.status}`)}
                </Text>
              </Flex>
            ))}
          </VStack>
        </Box>

        <Box
          bg="white"
          p={6}
          borderRadius="xl"
          boxShadow="sm"
          border="1px"
          borderColor="gray.100"
        >
          <Flex justify="space-between" align="center" mb={4}>
            <Text fontWeight="semibold" color="gray.800">
              {t("dashboard.recentTransactions")}
            </Text>
            <ChakraLink
              as={Link}
              href="/dashboard/purchase-history"
              fontSize="sm"
              color="blue.500"
              fontWeight="medium"
              _hover={{ textDecoration: "underline" }}
            >
              {t("common.viewAll")}
            </ChakraLink>
          </Flex>
          <VStack align="stretch" spacing={3}>
            {data.recentTransactions.map((tx) => (
              <Flex key={tx.id} justify="space-between" align="center">
                <Box>
                  <Text fontWeight="medium" fontSize="sm" color="gray.800">
                    {t(`pass.transactionDetails.${tx.detailKey}`)}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {tx.date} · {t(`common.${tx.type}`)}
                  </Text>
                </Box>
                <Text fontSize="sm" fontWeight="medium" color="gray.700">
                  {tx.amount !== null
                    ? formatCurrency(Math.abs(tx.amount))
                    : "—"}
                </Text>
              </Flex>
            ))}
          </VStack>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
