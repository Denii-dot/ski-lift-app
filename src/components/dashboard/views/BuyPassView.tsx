"use client";

import {
  Badge,
  Box,
  Button,
  Flex,
  Icon,
  List,
  ListIcon,
  ListItem,
  SimpleGrid,
  Text,
  useToast,
} from "@chakra-ui/react";
import { MdCheck, MdConfirmationNumber } from "react-icons/md";
import { PageHeader } from "@/components/dashboard/shared/PageHeader";
import { DataError, DataLoading } from "@/components/dashboard/shared/DataState";
import { useLocale } from "@/context/LocaleContext";
import { useApiData } from "@/hooks/useApiData";
import { fetchPassProducts, purchasePass } from "@/lib/api/client";
import { refreshNotifications } from "@/lib/api/http";
import { formatCurrency } from "@/types/client";

export function BuyPassView() {
  const toast = useToast();
  const { t, tList } = useLocale();
  const { data: products, loading, error, refetch } = useApiData(fetchPassProducts, []);

  const handlePurchase = async (productKey: string) => {
    const name = t(`pass.products.${productKey}.name`);
    try {
      await purchasePass(productKey);
      await refetch();
      refreshNotifications();
      toast({
        title: t("buyPass.mockPurchase"),
        description: t("buyPass.mockPurchaseDesc", { name }),
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch {
      toast({
        title: "API error",
        description: "Could not complete purchase.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  if (loading) return <DataLoading />;
  if (error || !products) return <DataError message={error ?? "No data"} />;

  return (
    <Box>
      <PageHeader title={t("buyPass.title")} subtitle={t("buyPass.subtitle")} />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={5}>
        {products.map((product) => (
          <Box
            key={product.id}
            bg="white"
            borderRadius="xl"
            border="1px"
            borderColor={product.popular ? "blue.200" : "gray.200"}
            boxShadow={product.popular ? "md" : "sm"}
            p={6}
            position="relative"
            display="flex"
            flexDirection="column"
          >
            {product.popular && (
              <Badge
                position="absolute"
                top={-3}
                left="50%"
                transform="translateX(-50%)"
                colorScheme="blue"
                borderRadius="full"
                px={3}
              >
                {t("buyPass.mostPopular")}
              </Badge>
            )}

            <Flex
              w="48px"
              h="48px"
              borderRadius="lg"
              bg="blue.50"
              align="center"
              justify="center"
              mb={4}
            >
              <Icon as={MdConfirmationNumber} boxSize={6} color="blue.500" />
            </Flex>

            <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={1}>
              {t(`pass.products.${product.productKey}.name`)}
            </Text>
            <Text fontSize="3xl" fontWeight="bold" color="gray.900" mb={4}>
              {formatCurrency(product.price)}
            </Text>

            <List spacing={2} flex={1} mb={6}>
              {tList(`pass.products.${product.productKey}.features`).map(
                (feature) => (
                  <ListItem
                    key={feature}
                    fontSize="sm"
                    color="gray.600"
                    display="flex"
                    alignItems="flex-start"
                  >
                    <ListIcon as={MdCheck} color="green.500" mt={0.5} />
                    {feature}
                  </ListItem>
                )
              )}
            </List>

            <Button
              w="full"
              colorScheme="blue"
              borderRadius="lg"
              onClick={() => handlePurchase(product.productKey)}
            >
              {t("common.buyNow")}
            </Button>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
