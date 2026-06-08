"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Icon,
  IconButton,
  Input,
  Link as ChakraLink,
  SimpleGrid,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { MdHelpOutline, MdLogin } from "react-icons/md";
import { AuthTopBar } from "@/components/shared/AuthTopBar";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { DEMO_EMAILS, type UserRole } from "@/types/user";
import { LogoIcon } from "./LogoIcon";

const ROLES: UserRole[] = ["client", "employee", "manager", "guest"];

export function LoginScreen() {
  const router = useRouter();
  const toast = useToast();
  const { login, quickLogin } = useAuth();
  const { locale, t } = useLocale();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/dashboard");
        return;
      }

      toast({
        title: t("login.invalidEmailTitle"),
        description: t("login.invalidEmailDesc"),
        status: "error",
        duration: 4000,
        isClosable: true,
        position: "top",
      });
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

  const fillDemoCredentials = (role: UserRole) => {
    flushSync(() => {
      setEmail(DEMO_EMAILS[role]);
      setPassword("demo");
    });
  };

  const handleQuickLogin = async (role: UserRole) => {
    fillDemoCredentials(role);
    setIsSubmitting(true);

    try {
      await quickLogin(role);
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
      bg="page.bg"
      align="center"
      justify="center"
      px={4}
      py={{ base: 16, md: 10 }}
      position="relative"
    >
      <AuthTopBar />

      <VStack spacing={4} w="full" maxW="420px" key={locale} pt={{ base: 2, md: 0 }}>
        <Box
          bg="white"
          w="full"
          p={{ base: 6, sm: 8, md: 10 }}
          borderRadius="xl"
          boxShadow="lg"
        >
          <LogoIcon />

          <Heading
            as="h1"
            size="lg"
            textAlign="center"
            color="gray.800"
            fontWeight="bold"
            mb={1}
          >
            {t("common.appName")}
          </Heading>
          <Text textAlign="center" color="gray.500" fontSize="sm" mb={8}>
            {t("common.appSubtitle")}
          </Text>

          <Box as="form" onSubmit={handleSignIn}>
            <VStack spacing={5} align="stretch">
              <FormControl isRequired>
                <FormLabel fontSize="sm" color="gray.600" mb={1}>
                  {t("login.email")}
                </FormLabel>
                <Input
                  type="email"
                  placeholder={t("login.emailPlaceholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  size="lg"
                  borderRadius="lg"
                  borderColor="gray.200"
                  _placeholder={{ color: "gray.400" }}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm" color="gray.600" mb={1}>
                  {t("login.password")}
                </FormLabel>
                <Input
                  type="password"
                  placeholder={t("login.passwordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  size="lg"
                  borderRadius="lg"
                  borderColor="gray.200"
                  _placeholder={{ color: "gray.400" }}
                />
              </FormControl>

              <Button
                type="submit"
                size="lg"
                w="full"
                borderRadius="lg"
                bgGradient="linear(to-r, blue.500, teal.400)"
                color="white"
                fontWeight="semibold"
                isLoading={isSubmitting}
                _hover={{ bgGradient: "linear(to-r, blue.600, teal.500)" }}
                _active={{ bgGradient: "linear(to-r, blue.700, teal.600)" }}
                leftIcon={<Icon as={MdLogin} boxSize={5} />}
              >
                {t("login.signIn")}
              </Button>
            </VStack>
          </Box>

          <Divider my={8} borderColor="gray.200" />

          <Text textAlign="center" fontSize="sm" color="gray.500" mb={4}>
            {t("login.quickLogin")}
          </Text>

          <SimpleGrid columns={2} spacing={3}>
            {ROLES.map((role) => (
              <Button
                key={role}
                type="button"
                variant="outline"
                borderColor="gray.200"
                color="gray.700"
                fontWeight="medium"
                fontSize="sm"
                borderRadius="lg"
                py={2.5}
                h="auto"
                onClick={() => handleQuickLogin(role)}
                isDisabled={isSubmitting}
                _hover={{ bg: "gray.50" }}
              >
                {t(`roles.${role}`)}
              </Button>
            ))}
          </SimpleGrid>
        </Box>

        <Text textAlign="center" fontSize="sm" color="gray.600">
          {t("login.noAccount")}{" "}
          <ChakraLink
            as={Link}
            href="/register"
            color="blue.500"
            fontWeight="semibold"
            _hover={{ textDecoration: "underline", color: "blue.600" }}
          >
            {t("login.createAccount")}
          </ChakraLink>
        </Text>

        <Text textAlign="center" fontSize="xs" color="gray.400" px={4}>
          {t("login.demoFooter")}
        </Text>
      </VStack>

      <IconButton
        aria-label={t("login.helpAria")}
        icon={<Icon as={MdHelpOutline} />}
        position="fixed"
        bottom={{ base: 4, md: 6 }}
        right={{ base: 4, md: 6 }}
        borderRadius="full"
        bg="gray.900"
        color="white"
        size="md"
        zIndex={1000}
        _hover={{ bg: "gray.700" }}
        onClick={() =>
          toast({
            title: t("login.helpTitle"),
            description: t("login.helpDesc"),
            status: "info",
            duration: 5000,
            isClosable: true,
          })
        }
      />
    </Flex>
  );
}
