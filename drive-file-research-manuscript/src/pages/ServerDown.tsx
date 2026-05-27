import React from 'react';
import { Box, VStack, HStack, Heading, Text, Button, Icon } from '@chakra-ui/react';
import { FiAlertTriangle, FiHome, FiRefreshCcw } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const ServerDown: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box minH="100dvh" bg="gray.950" color="white" px={4} py={10}>
      <VStack
        gap={6}
        maxW="520px"
        mx="auto"
        textAlign="center"
        bg="rgba(255,255,255,0.05)"
        border="1px solid"
        borderColor="whiteAlpha.200"
        borderRadius="3xl"
        p={{ base: 8, md: 12 }}
        boxShadow="0 32px 80px rgba(0,0,0,0.35)"
      >
        <Box
          w={20}
          h={20}
          borderRadius="full"
          bg="red.500"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Icon as={FiAlertTriangle} boxSize={10} color="white" />
        </Box>
        <Heading size="xl" letterSpacing="-0.03em">
          Server unavailable
        </Heading>
        <Text fontSize="lg" color="gray.200" maxW="lg">
          The web server is currently offline or unreachable. If you were trying to open a page, please try again in a few moments.
          If the issue persists, check your network connection or contact the site administrator.
        </Text>
        <VStack gap={3} w="full" align="stretch">
          <Button
            size="lg"
            borderRadius="full"
            bg="white"
            color="gray.900"
            fontWeight="700"
            _hover={{ bg: 'gray.100' }}
            onClick={() => navigate('/')}
          >
            <HStack gap={2} align="center" justify="center">
              <Icon as={FiHome} />
              <span>Go back home</span>
            </HStack>
          </Button>
          <Button
            size="lg"
            borderRadius="full"
            variant="outline"
            borderColor="whiteAlpha.400"
            color="white"
            fontWeight="700"
            onClick={() => window.location.reload()}
          >
            <HStack gap={2} align="center" justify="center">
              <Icon as={FiRefreshCcw} />
              <span>Refresh page</span>
            </HStack>
          </Button>
        </VStack>
      </VStack>
    </Box>
  );
};

export default ServerDown;
