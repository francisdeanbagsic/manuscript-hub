import React, { useState } from 'react';
import { Box, Container, Input, Button, Heading, Text, VStack, HStack, Icon } from '@chakra-ui/react';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await api.adminLogin(email, password);
      if (response.token) {
        localStorage.setItem('adminToken', response.token);
        localStorage.setItem('adminEmail', response.admin.email);
        navigate('/dashboard');
      } else {
        setError(response.error || 'Invalid email or password');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box position="relative" minH="100vh" w="100%" overflow="hidden">
      {/* Background Pattern */}
      <Box
        position="fixed"
        top={0}
        left={0}
        right={0}
        bottom={0}
        zIndex={0}
        pointerEvents="none"
        bg="linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)"
      >
        {/* SVG Pattern */}
        <svg
          width="100%"
          height="100%"
          style={{
            position: 'absolute',
            opacity: 0.08,
          }}
        >
          <defs>
            <pattern id="infinitePatternLogin" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="1" />
              <circle cx="50" cy="50" r="20" fill="none" stroke="white" strokeWidth="1" />
              <circle cx="50" cy="50" r="10" fill="none" stroke="white" strokeWidth="1" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.5" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#infinitePatternLogin)" />
        </svg>

        {/* Animated Gradient Overlay */}
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          background="linear-gradient(45deg, transparent 0%, rgba(99,102,241,0.08) 25%, transparent 50%, rgba(139,92,246,0.08) 75%, transparent 100%)"
          backgroundSize="200% 200%"
          animation="gradientShift 15s ease infinite"
        />
      </Box>

      {/* Content */}
      <Box
        position="relative"
        zIndex={10}
        minH="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        {/* Animated Background Orbs */}
        <Box
          position="absolute"
          top="-50%"
          right="-50%"
          w="500px"
          h="500px"
          borderRadius="full"
          background="radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)"
          filter="blur(40px)"
          animation="float 20s infinite ease-in-out"
        />
        <Box
          position="absolute"
          bottom="-50%"
          left="-50%"
          w="400px"
          h="400px"
          borderRadius="full"
          background="radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)"
          filter="blur(40px)"
          animation="float 25s infinite ease-in-out 5s"
        />

        <Container maxW="500px" position="relative" zIndex={10}>
          <VStack gap={8} align="stretch">
            {/* Header */}
            <VStack gap={2} textAlign="center">
              <Box
                w="60px"
                h="60px"
                borderRadius="xl"
                background="linear-gradient(135deg, rgba(99,102,241,0.8) 0%, rgba(139,92,246,0.8) 100%)"
                display="flex"
                alignItems="center"
                justifyContent="center"
                mx="auto"
                boxShadow="0 15px 35px rgba(139,92,246,0.3)"
                backdropFilter="blur(10px)"
                border="1px solid rgba(139,92,246,0.4)"
              >
                <Text fontSize="32px" fontWeight="bold" color="white">
                  ⚙️
                </Text>
              </Box>
              <Heading
                size="xl"
                color="white"
                letterSpacing="-0.5px"
              >
                Admin Access
              </Heading>
              <Text
                color="rgba(255,255,255,0.6)"
                fontSize="sm"
              >
                Secure admin portal for research manuscript management
              </Text>
            </VStack>

            {/* Login Form */}
            <Box
              as="form"
              onSubmit={handleLogin}
              p={8}
              borderRadius="2xl"
              background="rgba(255,255,255,0.05)"
              backdropFilter="blur(20px)"
              border="1px solid rgba(139,92,246,0.2)"
              boxShadow="0 25px 50px rgba(0,0,0,0.3)"
            >
              <VStack gap={4} align="stretch">
                {/* Email Input */}
                <Box>
                  <HStack
                    px={4}
                    py={3}
                    borderRadius="lg"
                    background="rgba(255,255,255,0.08)"
                    border="1px solid rgba(139,92,246,0.3)"
                    transition="all 0.3s ease"
                    _focusWithin={{
                      background: 'rgba(255,255,255,0.12)',
                      borderColor: 'rgba(139,92,246,0.8)',
                      boxShadow: '0 0 20px rgba(139,92,246,0.3)',
                    }}
                  >
                    <Icon as={FiMail} color="rgba(139,92,246,0.6)" />
                    <Input
                      type="email"
                      placeholder="admin@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      bg="transparent"
                      border="none"
                      color="white"
                      _placeholder={{ color: 'rgba(255,255,255,0.4)' }}
                      fontSize="sm"
                      _focus={{ boxShadow: 'none' }}
                    />
                  </HStack>
                </Box>

                {/* Password Input */}
                <Box>
                  <HStack
                    px={4}
                    py={3}
                    borderRadius="lg"
                    background="rgba(255,255,255,0.08)"
                    border="1px solid rgba(139,92,246,0.3)"
                    transition="all 0.3s ease"
                    _focusWithin={{
                      background: 'rgba(255,255,255,0.12)',
                      borderColor: 'rgba(139,92,246,0.8)',
                      boxShadow: '0 0 20px rgba(139,92,246,0.3)',
                    }}
                  >
                    <Icon as={FiLock} color="rgba(139,92,246,0.6)" />
                    <Input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      bg="transparent"
                      border="none"
                      color="white"
                      _placeholder={{ color: 'rgba(255,255,255,0.4)' }}
                      fontSize="sm"
                      _focus={{ boxShadow: 'none' }}
                    />
                  </HStack>
                </Box>

                {/* Error Message */}
                {error && (
                  <Box
                    p={3}
                    borderRadius="lg"
                    background="rgba(245,101,101,0.1)"
                    border="1px solid rgba(245,101,101,0.3)"
                  >
                    <Text color="rgb(245,101,101)" fontSize="sm">
                      {error}
                    </Text>
                  </Box>
                )}

                {/* Login Button */}
                <Button
                  type="submit"
                  loading={isLoading}
                  w="100%"
                  py={3}
                  fontSize="sm"
                  fontWeight="600"
                  color="white"
                  background="linear-gradient(135deg, rgba(99,102,241,0.8) 0%, rgba(139,92,246,0.8) 100%)"
                  border="1px solid rgba(139,92,246,0.4)"
                  borderRadius="lg"
                  transition="all 0.3s ease"
                  _hover={{
                    background: 'linear-gradient(135deg, rgba(99,102,241,1) 0%, rgba(139,92,246,1) 100%)',
                    boxShadow: '0 15px 35px rgba(139,92,246,0.4)',
                    transform: 'translateY(-2px)',
                  }}
                  _active={{
                    transform: 'translateY(0)',
                  }}
                >
                  <HStack justify="center" w="100%">
                    <Text>Sign In</Text>
                    <Icon as={FiArrowRight} />
                  </HStack>
                </Button>
              </VStack>
            </Box>

            {/* Demo Credentials */}
          </VStack>
        </Container>
      </Box>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-30px) translateX(-30px);
          }
          66% {
            transform: translateY(30px) translateX(30px);
          }
        }

        @keyframes gradientShift {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
      `}</style>
    </Box>
  );
};

export default Login;
