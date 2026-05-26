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
import { useLocale } from "@/context/LocaleContext";
import { PASS_PRODUCTS, formatCurrency } from "@/lib/mock/client-data";

export function BuyPassView() {
  const toast = useToast();
  const { t, tList } = useLocale();

  const handlePurchase = (productKey: string) => {
    const name = t(`pass.products.${productKey}.name`);
    toast({
      title: t("buyPass.mockPurchase"),
      description: t("buyPass.mockPurchaseDesc", { name }),
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Box>
      <PageHeader title={t("buyPass.title")} subtitle={t("buyPass.subtitle")} />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={5}>
        {PASS_PRODUCTS.map((product) => (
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
