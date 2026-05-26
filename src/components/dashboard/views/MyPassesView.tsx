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
import { useLocale } from "@/context/LocaleContext";
import { MOCK_PASSES, type Pass } from "@/lib/mock/client-data";

function PassListCard({ pass }: { pass: Pass }) {
  const { t } = useLocale();
  const isActive = pass.status === "active";
  const statusColor =
    pass.status === "active"
      ? "green"
      : pass.status === "lost"
        ? "yellow"
        : "gray";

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

      <Flex gap={3} direction={pass.status === "active" ? "row" : "column"}>
        <Button
          flex={1}
          variant="outline"
          size="sm"
          borderColor={isActive ? "whiteAlpha.600" : "gray.300"}
          color={isActive ? "white" : "gray.700"}
          bg={isActive ? "whiteAlpha.200" : "white"}
          leftIcon={<Icon as={MdDownload} />}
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
          >
            {t("dashboard.buyNewPass")}
          </Button>
        }
      />

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        {MOCK_PASSES.map((pass) => (
          <PassListCard key={pass.id} pass={pass} />
        ))}
      </SimpleGrid>
    </Box>
  );
}
