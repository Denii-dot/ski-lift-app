"use client";

import Link from "next/link";
import {
  Badge,
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Icon,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import { MdDownload, MdReportProblem } from "react-icons/md";
import { PageHeader } from "@/components/dashboard/shared/PageHeader";
import { DataError, DataLoading } from "@/components/dashboard/shared/DataState";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { useApiData } from "@/hooks/useApiData";
import { fetchPasses } from "@/lib/api/client";
import { downloadPassPdf } from "@/lib/pass-pdf";
import type { Pass } from "@/types/client";

function PassListCard({
  pass,
  holderName,
}: {
  pass: Pass;
  holderName: string;
}) {
  const { t } = useLocale();
  const isActive = pass.status === "active";
  const statusColor =
    pass.status === "active"
      ? "green"
      : pass.status === "lost"
        ? "yellow"
        : "gray";

  const handleDownload = async () => {
    await downloadPassPdf(pass, holderName, {
      title: t("passPdf.title"),
      subtitle: t("passPdf.subtitle"),
      holderLabel: t("passPdf.holder"),
      passIdLabel: t("pass.passId"),
      typeLabel: t("passPdf.type"),
      typeValue: t(`pass.types.${pass.typeKey}`),
      statusLabel: t("passPdf.status"),
      statusValue: t(`common.${pass.status}`),
      validFromLabel: t("passPdf.validFrom"),
      validUntilLabel: t("pass.validUntil"),
      ridesUsedLabel: t("pass.ridesUsed"),
      footer: t("passPdf.footer"),
    });
  };

  return (
    <Box
      borderRadius="xl"
      overflow="hidden"
      bg={isActive ? undefined : "gray.50"}
      bgGradient={isActive ? "linear(to-r, blue.500, teal.400)" : undefined}
      border={isActive ? "none" : "1px"}
      borderColor="gray.200"
      p={6}
      position="relative"
    >
      <Badge
        position="absolute"
        top={4}
        right={4}
        colorScheme={statusColor}
        borderRadius="full"
        px={3}
        textTransform="lowercase"
        variant={pass.status === "expired" ? "outline" : "solid"}
      >
        {t(`common.${pass.status}`)}
      </Badge>

      <Text
        fontSize="xl"
        fontWeight="bold"
        color={isActive ? "white" : "gray.800"}
        mb={4}
      >
        {t(`pass.types.${pass.typeKey}`)}
      </Text>

      <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={5}>
        {(
          [
            ["pass.passId", pass.id],
            ["pass.validUntil", pass.validUntil],
            ["pass.ridesUsed", String(pass.ridesUsed)],
            ["pass.purchaseDate", pass.purchaseDate],
          ] as const
        ).map(([labelKey, value]) => (
          <GridItem key={labelKey}>
            <Text
              fontSize="xs"
              color={isActive ? "whiteAlpha.800" : "gray.500"}
            >
              {t(labelKey)}
            </Text>
            <Text
              fontWeight="semibold"
              color={isActive ? "white" : "gray.800"}
            >
              {value}
            </Text>
          </GridItem>
        ))}
      </Grid>

      <Flex
        gap={3}
        mt={5}
        direction={{ base: "column", sm: pass.status === "active" ? "row" : "column" }}
      >
        <Button
          flex={1}
          variant="outline"
          size="sm"
          borderColor={isActive ? "whiteAlpha.600" : "gray.300"}
          color={isActive ? "white" : "gray.700"}
          bg={isActive ? "whiteAlpha.200" : "white"}
          leftIcon={<Icon as={MdDownload} />}
          onClick={handleDownload}
        >
          {t("common.download")}
        </Button>
        {pass.status === "active" && (
          <Button
            as={Link}
            href="/dashboard/report-lost"
            flex={1}
            variant="outline"
            size="sm"
            borderColor="whiteAlpha.600"
            color="white"
            bg="whiteAlpha.200"
            leftIcon={<Icon as={MdReportProblem} />}
          >
            {t("myPasses.reportLost")}
          </Button>
        )}
      </Flex>
    </Box>
  );
}

export function MyPassesView() {
  const { t } = useLocale();
  const { user } = useAuth();
  const { data: passes, loading, error } = useApiData(fetchPasses, []);

  if (loading) return <DataLoading />;
  if (error || !passes) return <DataError message={error ?? "No data"} />;

  return (
    <Box>
      <PageHeader
        title={t("myPasses.title")}
        subtitle={t("myPasses.subtitle")}
        action={
          <Button
            as={Link}
            href="/dashboard/buy-pass"
            colorScheme="blue"
            borderRadius="lg"
            w={{ base: "full", md: "auto" }}
          >
            {t("dashboard.buyNewPass")}
          </Button>
        }
      />

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        {passes.map((pass) => (
          <PassListCard key={pass.id} pass={pass} holderName={user?.name ?? "—"} />
        ))}
      </SimpleGrid>
    </Box>
  );
}
