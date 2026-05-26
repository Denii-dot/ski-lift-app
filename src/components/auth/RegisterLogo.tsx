import { Box, Flex, Icon, Text } from "@chakra-ui/react";
import { MdAttractions, MdDownhillSkiing } from "react-icons/md";

export function RegisterLogo() {
  return (
    <Box
      w="88px"
      h="88px"
      borderRadius="2xl"
      bgGradient="linear(to-br, teal.400, cyan.500)"
      mx="auto"
      mb={5}
      p={3}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      boxShadow="md"
    >
      <Flex align="center" justify="center" gap={1} mb={1}>
        <Icon as={MdAttractions} boxSize={5} color="white" />
        <Icon as={MdDownhillSkiing} boxSize={4} color="whiteAlpha.900" />
      </Flex>
      <Text
        fontSize="7px"
        fontWeight="bold"
        color="white"
        letterSpacing="wider"
        textAlign="center"
        lineHeight="short"
      >
        QUEUE
        <br />
        MANAGER
      </Text>
    </Box>
  );
}
