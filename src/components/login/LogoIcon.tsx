import { Box, Icon } from "@chakra-ui/react";
import { MdConfirmationNumber } from "react-icons/md";

export function LogoIcon() {
  return (
    <Box
      w="56px"
      h="56px"
      borderRadius="xl"
      bgGradient="linear(to-r, blue.500, teal.400)"
      display="flex"
      alignItems="center"
      justifyContent="center"
      mx="auto"
      mb={4}
    >
      <Icon as={MdConfirmationNumber} boxSize={7} color="white" />
    </Box>
  );
}
