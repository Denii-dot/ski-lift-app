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
  Text,
} from "@chakra-ui/react";
import { MdDownload, MdReportProblem } from "react-icons/md";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { downloadPassPdf } from "@/lib/pass-pdf";
import type { Pass } from "@/types/client";

interface PassGradientCardProps {
  pass: Pass;
  showActions?: boolean;
}

export function PassGradientCard({
  pass,
  showActions = false,
}: PassGradientCardProps) {
  const { t } = useLocale();
  const { user } = useAuth();
  const isGradient = pass.status === "active";

  const statusColor =
    pass.status === "active"
      ? "green"
      : pass.status === "lost"
        ? "yellow"
        : "gray";

  const handleDownload = async () => {
    await downloadPassPdf(pass, user?.name ?? "—", {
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
      bg={isGradient ? undefined : "gray.50"}
      bgGradient={isGradient ? "linear(to-r, blue.500, teal.400)" : undefined}
      border={isGradient ? "none" : "1px"}
      borderColor="gray.200"
      p={6}
      position="relative"
      w="full"
      minW={0}
    >
      <Badge
        position="absolute"
        top={4}
        right={4}
        colorScheme={statusColor}
        borderRadius="full"
        px={3}
        textTransform="lowercase"
      >
        {t(`common.${pass.status}`)}
      </Badge>

      <Text
        fontSize="2xl"
        fontWeight="bold"
        color={isGradient ? "white" : "gray.800"}
        mb={4}
      >
        {t(`pass.types.${pass.typeKey}`)}
      </Text>

      <Grid templateColumns="repeat(2, 1fr)" gap={4}>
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
              color={isGradient ? "whiteAlpha.800" : "gray.500"}
            >
              {t(labelKey)}
            </Text>
            <Text
              fontWeight="semibold"
              color={isGradient ? "white" : "gray.800"}
            >
              {value}
            </Text>
          </GridItem>
        ))}
      </Grid>

      {showActions && (
        <Flex gap={3} mt={5} direction={{ base: "column", sm: "row" }}>
          <Button
            flex={1}
            variant="outline"
            size="sm"
            borderColor={isGradient ? "whiteAlpha.600" : "gray.300"}
            color={isGradient ? "white" : "gray.700"}
            bg={isGradient ? "whiteAlpha.200" : "white"}
            leftIcon={<Icon as={MdDownload} />}
            _hover={{ bg: isGradient ? "whiteAlpha.300" : "gray.50" }}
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
              borderColor={isGradient ? "whiteAlpha.600" : "gray.300"}
              color={isGradient ? "white" : "gray.700"}
              bg={isGradient ? "whiteAlpha.200" : "white"}
              leftIcon={<Icon as={MdReportProblem} />}
              _hover={{ bg: isGradient ? "whiteAlpha.300" : "gray.50" }}
            >
              {t("myPasses.reportLost")}
            </Button>
          )}
        </Flex>
      )}
    </Box>
  );
}
