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
import { useLocale } from "@/context/LocaleContext";
import {
  MOCK_TRANSACTIONS,
  TRANSACTION_SUMMARY,
  formatCurrency,
  type TransactionFilter,
} from "@/lib/mock/client-data";

export function PurchaseHistoryView() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<TransactionFilter>("all");

  const FILTERS: { id: TransactionFilter; label: string }[] = [
    { id: "all", label: t("purchaseHistory.all") },
    { id: "purchases", label: t("purchaseHistory.purchases") },
    { id: "rides", label: t("purchaseHistory.rides") },
    { id: "refunds", label: t("purchaseHistory.refunds") },
  ];

  const filtered = useMemo(() => {
    if (filter === "all") return MOCK_TRANSACTIONS;
    if (filter === "purchases")
      return MOCK_TRANSACTIONS.filter((tx) => tx.type === "purchase");
    if (filter === "rides")
      return MOCK_TRANSACTIONS.filter((tx) => tx.type === "ride");
    return MOCK_TRANSACTIONS.filter((tx) => tx.type === "refund");
  }, [filter]);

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

      <Text fontWeight="semibold" color="gray.800" mb={4}>
        {t("purchaseHistory.summary")}
      </Text>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
        <SummaryCard
          label={t("purchaseHistory.totalTransactions")}
          value={String(TRANSACTION_SUMMARY.totalTransactions)}
        />
        <SummaryCard
          label={t("purchaseHistory.totalSpent")}
          value={formatCurrency(TRANSACTION_SUMMARY.totalSpent)}
        />
        <SummaryCard
          label={t("purchaseHistory.ridesTaken")}
          value={String(TRANSACTION_SUMMARY.ridesTaken)}
        />
      </SimpleGrid>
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
