"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  Icon,
  Link,
  SimpleGrid,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { MdDownload, MdFilterList } from "react-icons/md";
import { PageHeader } from "@/components/dashboard/shared/PageHeader";
import { DataError, DataLoading } from "@/components/dashboard/shared/DataState";
import { useLocale } from "@/context/LocaleContext";
import { useApiData } from "@/hooks/useApiData";
import {
  fetchTransactionSummary,
  fetchTransactions,
} from "@/lib/api/client";
import { formatCurrency, type TransactionFilter } from "@/types/client";

export function PurchaseHistoryView() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const { data: transactions, loading, error } = useApiData(
    fetchTransactions,
    []
  );
  const { data: summary } = useApiData(fetchTransactionSummary, []);

  const FILTERS: { id: TransactionFilter; label: string }[] = [
    { id: "all", label: t("purchaseHistory.all") },
    { id: "purchases", label: t("purchaseHistory.purchases") },
    { id: "rides", label: t("purchaseHistory.rides") },
    { id: "refunds", label: t("purchaseHistory.refunds") },
  ];

  const filtered = useMemo(() => {
    if (!transactions) return [];
    if (filter === "all") return transactions;
    if (filter === "purchases")
      return transactions.filter((tx) => tx.type === "purchase");
    if (filter === "rides")
      return transactions.filter((tx) => tx.type === "ride");
    return transactions.filter((tx) => tx.type === "refund");
  }, [transactions, filter]);

  if (loading) return <DataLoading />;
  if (error || !transactions) return <DataError message={error ?? "No data"} />;

  return (
    <Box>
      <PageHeader
        title={t("purchaseHistory.title")}
        subtitle={t("purchaseHistory.subtitle")}
        action={
          <Button
            colorScheme="blue"
            borderRadius="lg"
            leftIcon={<Icon as={MdDownload} />}
            w={{ base: "full", md: "auto" }}
          >
            {t("purchaseHistory.downloadAll")}
          </Button>
        }
      />

      <Flex gap={2} mb={6} flexWrap="wrap" align="center">
        <Button
          size="sm"
          variant="outline"
          borderRadius="full"
          leftIcon={<Icon as={MdFilterList} />}
          pointerEvents="none"
        >
          {t("common.filter")}
        </Button>
        {FILTERS.map((f) => (
          <Button
            key={f.id}
            size="sm"
            borderRadius="full"
            colorScheme={filter === f.id ? "blue" : "gray"}
            variant={filter === f.id ? "solid" : "outline"}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </Flex>

      <Box
        bg="white"
        borderRadius="xl"
        border="1px"
        borderColor="gray.200"
        overflowX="auto"
        mb={8}
      >
        <Table size="sm">
          <Thead bg="gray.50">
            <Tr>
              <Th>{t("purchaseHistory.transactionId")}</Th>
              <Th>{t("purchaseHistory.date")}</Th>
              <Th>{t("purchaseHistory.type")}</Th>
              <Th>{t("purchaseHistory.details")}</Th>
              <Th isNumeric>{t("purchaseHistory.amount")}</Th>
              <Th>{t("purchaseHistory.status")}</Th>
              <Th>{t("purchaseHistory.actions")}</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filtered.map((tx) => (
              <Tr key={tx.id}>
                <Td fontWeight="medium">{tx.id}</Td>
                <Td>
                  <Text>{tx.date}</Text>
                  <Text fontSize="xs" color="gray.500">
                    {tx.time}
                  </Text>
                </Td>
                <Td>{t(`common.${tx.type}`)}</Td>
                <Td>{t(`pass.transactionDetails.${tx.detailKey}`)}</Td>
                <Td isNumeric fontWeight="medium">
                  {tx.amount !== null
                    ? `-${formatCurrency(Math.abs(tx.amount))}`
                    : "—"}
                </Td>
                <Td>
                  <Badge colorScheme="green" borderRadius="md">
                    {t("common.completed")}
                  </Badge>
                </Td>
                <Td>
                  {tx.type === "purchase" && (
                    <Link color="blue.500" fontSize="sm" fontWeight="medium">
                      {t("common.download")}
                    </Link>
                  )}
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      {summary && (
        <>
          <Text fontWeight="semibold" color="gray.800" mb={4}>
            {t("purchaseHistory.summary")}
          </Text>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            <SummaryCard
              label={t("purchaseHistory.totalTransactions")}
              value={String(summary.totalTransactions)}
            />
            <SummaryCard
              label={t("purchaseHistory.totalSpent")}
              value={formatCurrency(summary.totalSpent)}
            />
            <SummaryCard
              label={t("purchaseHistory.ridesTaken")}
              value={String(summary.ridesTaken)}
            />
          </SimpleGrid>
        </>
      )}
    </Box>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <Box
      bg="white"
      p={5}
      borderRadius="xl"
      border="1px"
      borderColor="gray.200"
    >
      <Text fontSize="sm" color="gray.500" mb={1}>
        {label}
      </Text>
      <Text fontSize="2xl" fontWeight="bold" color="gray.800">
        {value}
      </Text>
    </Box>
  );
}
