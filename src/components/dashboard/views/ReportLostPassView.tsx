"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Icon,
  ListItem,
  OrderedList,
  Select,
  Text,
  Textarea,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { MdInfo } from "react-icons/md";
import { PageHeader } from "@/components/dashboard/shared/PageHeader";
import { DataError, DataLoading } from "@/components/dashboard/shared/DataState";
import { useLocale } from "@/context/LocaleContext";
import { useApiData } from "@/hooks/useApiData";
import { fetchReportablePasses, reportLostPass } from "@/lib/api/client";
import { refreshNotifications } from "@/lib/api/http";

export function ReportLostPassView() {
  const toast = useToast();
  const { t, tList } = useLocale();
  const { data: reportablePasses, loading, error, refetch } = useApiData(
    fetchReportablePasses,
    []
  );
  const [passId, setPassId] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passId) {
      toast({
        title: t("reportLost.selectPassWarning"),
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setSubmitting(true);
    try {
      await reportLostPass(passId, reason);
      await refetch();
      refreshNotifications();
      toast({
        title: t("reportLost.submittedTitle"),
        description: t("reportLost.submittedDesc"),
        status: "success",
        duration: 4000,
        isClosable: true,
      });
      setPassId("");
      setReason("");
    } catch {
      toast({
        title: "API error",
        description: "Could not submit report.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <DataLoading />;
  if (error || !reportablePasses)
    return <DataError message={error ?? "No data"} />;

  return (
    <Box maxW="720px" mx="auto" w="full" px={{ base: 0, sm: 2 }}>
      <PageHeader
        title={t("reportLost.title")}
        subtitle={t("reportLost.subtitle")}
      />

      <Box
        bg="yellow.50"
        border="1px"
        borderColor="yellow.200"
        borderRadius="xl"
        p={5}
        mb={8}
      >
        <Flex align="flex-start" gap={3} mb={3}>
          <Icon as={MdInfo} color="yellow.600" boxSize={5} mt={0.5} />
          <Text fontWeight="semibold" color="gray.800">
            {t("reportLost.important")}
          </Text>
        </Flex>
        <VStack align="stretch" spacing={1} pl={8}>
          {tList("reportLost.importantList").map((item) => (
            <Text key={item} fontSize="sm" color="gray.700">
              • {item}
            </Text>
          ))}
        </VStack>
      </Box>

      <Box
        as="form"
        onSubmit={handleSubmit}
        bg="white"
        borderRadius="xl"
        border="1px"
        borderColor="gray.200"
        p={6}
        mb={6}
      >
        <VStack spacing={5} align="stretch">
          <FormControl isRequired>
            <FormLabel fontSize="sm" color="gray.700">
              {t("reportLost.selectPass")}
            </FormLabel>
            <Select
              placeholder={t("reportLost.choosePass")}
              value={passId}
              onChange={(e) => setPassId(e.target.value)}
              borderRadius="lg"
            >
              {reportablePasses.map((pass) => (
                <option key={pass.id} value={pass.id}>
                  {t(`pass.types.${pass.typeKey}`)} — {pass.id}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel fontSize="sm" color="gray.700">
              {t("reportLost.reason")}
            </FormLabel>
            <Textarea
              placeholder={t("reportLost.reasonPlaceholder")}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={5}
              borderRadius="lg"
            />
          </FormControl>

          <Button
            type="submit"
            colorScheme="blue"
            borderRadius="lg"
            size="lg"
            isLoading={submitting}
          >
            {t("reportLost.submit")}
          </Button>
        </VStack>
      </Box>

      <Box
        bg="gray.50"
        borderRadius="xl"
        p={6}
        border="1px"
        borderColor="gray.100"
      >
        <Text fontWeight="semibold" color="gray.800" mb={3}>
          {t("reportLost.whatNext")}
        </Text>
        <OrderedList spacing={2} fontSize="sm" color="gray.600" pl={4}>
          {tList("reportLost.whatNextList").map((item) => (
            <ListItem key={item}>{item}</ListItem>
          ))}
        </OrderedList>
      </Box>
    </Box>
  );
}
