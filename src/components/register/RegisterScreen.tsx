"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Link as ChakraLink,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { MdEmail, MdPerson } from "react-icons/md";
import { RegisterLogo } from "@/components/auth/RegisterLogo";
import { IconInput } from "@/components/auth/IconInput";
import { PasswordField } from "@/components/auth/PasswordField";
import { AuthTopBar } from "@/components/shared/AuthTopBar";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";

export function RegisterScreen() {
  const router = useRouter();
  const toast = useToast();
  const { register } = useAuth();
  const { locale, t } = useLocale();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await register({
        fullName,
        email,
        password,
        confirmPassword,
      });

      if (!result.ok) {
        toast({
          title: t(`register.errors.${result.error}`),
          status: "error",
          duration: 4000,
          isClosable: true,
          position: "top",
        });
        return;
      }

      toast({
        title: t("register.accountCreated"),
        description: t("register.welcome", { name: result.user.name }),
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      router.push("/dashboard");
    } catch {
      toast({
        title: "API error",
        description: "Backend is unavailable. Run: docker compose up -d",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      px={4}
      py={{ base: 16, md: 10 }}
      bgGradient="linear(to-b, blue.50, gray.50, white)"
    >
      <AuthTopBar />

      <Box
        as="form"
        onSubmit={handleSubmit}
        bg="white"
        w="full"
        maxW="440px"
        p={{ base: 6, sm: 8, md: 10 }}
        borderRadius="xl"
        boxShadow="lg"
        key={locale}
      >
        <RegisterLogo />

        <Heading
          as="h1"
          size="lg"
          textAlign="center"
          color="gray.800"
          fontWeight="bold"
          mb={1}
        >
          {t("register.title")}
        </Heading>
        <Text textAlign="center" color="gray.500" fontSize="sm" mb={8}>
          {t("common.appSubtitle")}
        </Text>

        <VStack spacing={5} align="stretch">
          <IconInput
            label={t("register.fullName")}
            placeholder={t("register.fullNamePlaceholder")}
            icon={MdPerson}
            value={fullName}
            onChange={setFullName}
          />
          <IconInput
            label={t("login.email")}
            placeholder={t("register.emailPlaceholder")}
            icon={MdEmail}
            type="email"
            value={email}
            onChange={setEmail}
          />
          <PasswordField
            label={t("login.password")}
            placeholder={t("register.passwordPlaceholder")}
            value={password}
            onChange={setPassword}
          />
          <PasswordField
            label={t("register.confirmPassword")}
            placeholder={t("register.confirmPasswordPlaceholder")}
            value={confirmPassword}
            onChange={setConfirmPassword}
          />

          <Button
            type="submit"
            size="lg"
            w="full"
            mt={2}
            borderRadius="lg"
            bgGradient="linear(to-r, blue.500, teal.400)"
            color="white"
            fontWeight="semibold"
            isLoading={isSubmitting}
            _hover={{ bgGradient: "linear(to-r, blue.600, teal.500)" }}
            _active={{ bgGradient: "linear(to-r, blue.700, teal.600)" }}
          >
            {t("register.signUp")}
          </Button>
        </VStack>

        <HStack my={8} spacing={4}>
          <Box flex={1} h="1px" bg="gray.200" />
          <Text fontSize="sm" color="gray.400" flexShrink={0}>
            {t("common.or")}
          </Text>
          <Box flex={1} h="1px" bg="gray.200" />
        </HStack>

        <Text textAlign="center" fontSize="sm" color="gray.600">
          {t("register.hasAccount")}{" "}
          <ChakraLink
            as={Link}
            href="/"
            color="blue.500"
            fontWeight="semibold"
            _hover={{ textDecoration: "underline", color: "blue.600" }}
          >
            {t("register.signIn")}
          </ChakraLink>
        </Text>
      </Box>
    </Flex>
  );
}
