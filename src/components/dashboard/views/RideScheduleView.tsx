"use client";

import {
  Badge,
  Box,
  Button,
  Flex,
  Icon,
  SimpleGrid,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { MdAccessTime, MdCalendarToday, MdDownload } from "react-icons/md";
import { PageHeader } from "@/components/dashboard/shared/PageHeader";
import { DataError, DataLoading } from "@/components/dashboard/shared/DataState";
import { useLocale } from "@/context/LocaleContext";
import { useApiData } from "@/hooks/useApiData";
import { fetchRideSchedule } from "@/lib/api/client";
import { downloadRideSchedulePdf } from "@/lib/ride-schedule-pdf";
import type { RideStatus } from "@/types/client";

export function RideScheduleView() {
  const { t } = useLocale();
  const { data, loading, error } = useApiData(fetchRideSchedule, []);

  const statusBadge: Record<RideStatus, string> = {
    operational: "green",
    maintenance: "yellow",
    closed: "red",
  };

  const handleDownload = async () => {
    if (!data) return;

    await downloadRideSchedulePdf(
      data,
      data.rides.map((ride) => ({
        name: t(`rides.names.${ride.nameKey}`),
        type: t(`rides.types.${ride.typeKey}`),
        status: t(`common.${ride.status}`),
        openTime: ride.openTime ?? "—",
        closeTime: ride.closeTime ?? "—",
        waitTime: ride.waitTime ?? "—",
        capacity: ride.capacity,
      })),
      {
        title: t("schedulePdf.title"),
        subtitle: t("schedulePdf.subtitle"),
        dateLabel: t("schedulePdf.dateLabel"),
        scheduleDate: data.scheduleDate,
        columns: {
          rideName: t("rideSchedule.rideName"),
          type: t("rideSchedule.type"),
          status: t("rideSchedule.status"),
          openTime: t("rideSchedule.openTime"),
          closeTime: t("rideSchedule.closeTime"),
          waitTime: t("rideSchedule.waitTime"),
          capacity: t("rideSchedule.capacity"),
        },
        summary: {
          operating: t("rideSchedule.operating"),
          maintenance: t("rideSchedule.underMaintenance"),
          closed: t("rideSchedule.temporarilyClosed"),
        },
        footer: t("schedulePdf.footer"),
      }
    );
  };

  if (loading) return <DataLoading />;
  if (error || !data) return <DataError message={error ?? "No data"} />;

  return (
    <Box>
      <PageHeader
        title={t("rideSchedule.title")}
        subtitle={t("rideSchedule.subtitle")}
        action={
          <Button
            colorScheme="blue"
            borderRadius="lg"
            leftIcon={<Icon as={MdDownload} />}
            w={{ base: "full", md: "auto" }}
            onClick={handleDownload}
          >
            {t("rideSchedule.downloadSchedule")}
          </Button>
        }
      />

      <Box
        bg="white"
        borderRadius="xl"
        border="1px"
        borderColor="gray.200"
        overflow="hidden"
        mb={8}
      >
        <Flex
          align="center"
          gap={2}
          px={6}
          py={4}
          borderBottom="1px"
          borderColor="gray.100"
        >
          <Icon as={MdCalendarToday} color="blue.500" />
          <Text fontWeight="semibold" color="gray.800">
            {data.scheduleDate}
          </Text>
        </Flex>

        <Box overflowX="auto">
          <Table size="sm">
            <Thead bg="gray.50">
              <Tr>
                <Th>{t("rideSchedule.rideName")}</Th>
                <Th>{t("rideSchedule.type")}</Th>
                <Th>{t("rideSchedule.status")}</Th>
                <Th>{t("rideSchedule.openTime")}</Th>
                <Th>{t("rideSchedule.closeTime")}</Th>
                <Th>{t("rideSchedule.waitTime")}</Th>
                <Th>{t("rideSchedule.capacity")}</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.rides.map((ride) => (
                <Tr key={ride.id}>
                  <Td fontWeight="medium">
                    {t(`rides.names.${ride.nameKey}`)}
                  </Td>
                  <Td>{t(`rides.types.${ride.typeKey}`)}</Td>
                  <Td>
                    <Badge
                      colorScheme={statusBadge[ride.status]}
                      borderRadius="md"
                      textTransform="lowercase"
                    >
                      {t(`common.${ride.status}`)}
                    </Badge>
                  </Td>
                  <Td>{ride.openTime ?? "—"}</Td>
                  <Td>{ride.closeTime ?? "—"}</Td>
                  <Td>{ride.waitTime ?? "—"}</Td>
                  <Td>{ride.capacity}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
        <StatusSummaryCard
          count={data.summary.operational}
          label={t("rideSchedule.operating")}
          colorScheme="green"
        />
        <StatusSummaryCard
          count={data.summary.maintenance}
          label={t("rideSchedule.underMaintenance")}
          colorScheme="yellow"
        />
        <StatusSummaryCard
          count={data.summary.closed}
          label={t("rideSchedule.temporarilyClosed")}
          colorScheme="red"
        />
      </SimpleGrid>
    </Box>
  );
}

function StatusSummaryCard({
  count,
  label,
  colorScheme,
}: {
  count: number;
  label: string;
  colorScheme: string;
}) {
  const bgMap: Record<string, string> = {
    green: "green.50",
    yellow: "yellow.50",
    red: "red.50",
  };
  const iconBgMap: Record<string, string> = {
    green: "green.500",
    yellow: "yellow.500",
    red: "red.500",
  };

  return (
    <Box
      bg="white"
      p={5}
      borderRadius="xl"
      border="1px"
      borderColor="gray.200"
    >
      <Flex align="center" gap={4}>
        <Flex
          w="48px"
          h="48px"
          borderRadius="lg"
          bg={bgMap[colorScheme]}
          align="center"
          justify="center"
        >
          <Icon
            as={MdAccessTime}
            boxSize={6}
            color={iconBgMap[colorScheme]}
          />
        </Flex>
        <Box>
          <Text fontSize="3xl" fontWeight="bold" color="gray.800">
            {count}
          </Text>
          <Text fontSize="sm" color="gray.500">
            {label}
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}
