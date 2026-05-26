"use client";

import { useState } from "react";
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
import { MOCK_USERS, type UserRole } from "@/lib/mock/users";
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

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const success = login(email, password);
    setIsSubmitting(false);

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
  };

  const handleQuickLogin = (role: UserRole) => {
    const user = MOCK_USERS[role];
    setEmail(user.email);
    setPassword("demo");
    quickLogin(role);
    router.push("/dashboard");
  };

  return (
    <Flex
      minH="100vh"
      bg="page.bg"
      align="center"
      justify="center"
      px={4}
      py={10}
      position="relative"
    >
      <AuthTopBar />

      <VStack spacing={4} w="full" maxW="420px" key={locale}>
        <Box
          as="form"
          onSubmit={handleSignIn}
          bg="white"
          w="full"
          p={{ base: 8, md: 10 }}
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

          <Divider my={8} borderColor="gray.200" />

          <Text textAlign="center" fontSize="sm" color="gray.500" mb={4}>
            {t("login.quickLogin")}
          </Text>

          <SimpleGrid columns={2} spacing={3}>
            {ROLES.map((role) => (
              <Box
                key={role}
                as="button"
                type="button"
                onClick={() => handleQuickLogin(role)}
                px={4}
                py={2.5}
                borderRadius="lg"
                border="1px solid"
                borderColor="gray.200"
                bg="white"
                color="gray.700"
                fontWeight="medium"
                fontSize="sm"
                cursor="pointer"
                textAlign="center"
                _hover={{ bg: "gray.50" }}
              >
                {t(`roles.${role}`)}
              </Box>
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
        bottom={6}
        right={6}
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
