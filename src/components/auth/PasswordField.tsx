"use client";

import { useState } from "react";
import {
  FormControl,
  FormLabel,
  Icon,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
} from "@chakra-ui/react";
import { MdLock, MdVisibility, MdVisibilityOff } from "react-icons/md";

interface PasswordFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  isRequired?: boolean;
}

export function PasswordField({
  label,
  placeholder,
  value,
  onChange,
  isRequired = true,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <FormControl isRequired={isRequired}>
      <FormLabel fontSize="sm" color="gray.600" mb={1}>
        {label}
      </FormLabel>
      <InputGroup size="lg">
        <InputLeftElement pointerEvents="none" h="full">
          <Icon as={MdLock} color="gray.400" boxSize={5} />
        </InputLeftElement>
        <Input
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          pl={12}
          pr={12}
          borderRadius="lg"
          borderColor="gray.200"
          _placeholder={{ color: "gray.400" }}
        />
        <InputRightElement h="full">
          <IconButton
            aria-label={visible ? "Ukryj hasło" : "Pokaż hasło"}
            variant="ghost"
            size="sm"
            icon={
              <Icon
                as={visible ? MdVisibilityOff : MdVisibility}
                color="gray.400"
                boxSize={5}
              />
            }
            onClick={() => setVisible((v) => !v)}
            _hover={{ bg: "transparent" }}
          />
        </InputRightElement>
      </InputGroup>
    </FormControl>
  );
}
