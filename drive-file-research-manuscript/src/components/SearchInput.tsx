import React from 'react';
import { Box, Input, Flex, Button } from '@chakra-ui/react';
import { FaSearch } from 'react-icons/fa';

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  onClear?: () => void;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  onClear,
}) => {
  return (
    <Box
      className="light-surface"
      bg="white"
      borderRadius="xl"
      p={2}
      boxShadow="0 4px 20px rgba(15, 23, 42, 0.06)"
      border="1px solid"
      borderColor="gray.200"
      _focusWithin={{
        borderColor: '#6366f1',
        boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.15)',
      }}
    >
      <Flex align="center" gap={2} px={2}>
        <Box color="gray.500" flexShrink={0} aria-hidden>
          <FaSearch size={15} />
        </Box>
        <Input
          flex={1}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          border="none"
          bg="transparent"
          color="gray.900"
          fontSize={{ base: '16px', md: 'md' }}
          minH="44px"
          _placeholder={{ color: 'gray.400' }}
          _focus={{ boxShadow: 'none', outline: 'none' }}
          css={{
            WebkitTextFillColor: '#0f172a',
            caretColor: '#6366f1',
          }}
        />
        {value && onClear && (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            color="gray.500"
            fontWeight="600"
            borderRadius="md"
            onClick={onClear}
          >
            Clear
          </Button>
        )}
      </Flex>
    </Box>
  );
};

export default SearchInput;
