"use client";

import {
  FormControl,
  FormLabel,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react";
import type { IconType } from "react-icons";

interface IconInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon: IconType;
  type?: string;
  isRequired?: boolean;
}

export function IconInput({
  label,
  placeholder,
  value,
  onChange,
  icon,
  type = "text",
  isRequired = true,
}: IconInputProps) {
  return (
    <FormControl isRequired={isRequired}>
      <FormLabel fontSize="sm" color="gray.600" mb={1}>
        {label}
      </FormLabel>
      <InputGroup size="lg">
        <InputLeftElement pointerEvents="none" h="full">
          <Icon as={icon} color="gray.400" boxSize={5} />
        </InputLeftElement>
        <Input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          pl={12}
          borderRadius="lg"
          borderColor="gray.200"
          _placeholder={{ color: "gray.400" }}
        />
      </InputGroup>
    </FormControl>
  );
}
