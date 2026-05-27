import React from 'react';
import { Box, Container, Heading, Text, VStack, Link, Flex } from '@chakra-ui/react';
import { FaFacebook } from 'react-icons/fa';
import FadeIn from './motion/FadeIn';

const Footer: React.FC = () => {
  return (
    <Box bg="gray.900" color="white" py={{ base: 10, md: 12 }} px="var(--page-gutter)">
      <Container maxW="container.xl" px={0}>
        <FadeIn>
          <VStack gap={{ base: 5, md: 6 }} textAlign="center">
            <Box>
              <Heading size={{ base: 'md', md: 'lg' }} mb={2} fontFamily="var(--font-display)">
                Julia Ortiz Luis National High School
              </Heading>
              <Text fontSize={{ base: 'xs', md: 'sm' }} color="gray.400">
                Drive File Research Manuscript Platform
              </Text>
            </Box>

            <Flex justify="center" gap={4} flexWrap="wrap">
              <Link
                href="https://www.facebook.com/shs.jolnhs"
                target="_blank"
                rel="noopener noreferrer"
                display="inline-flex"
                alignItems="center"
                gap={2}
                minH="44px"
                px={4}
                borderRadius="lg"
                transition="all 0.25s"
                _hover={{
                  color: 'blue.400',
                  bg: 'rgba(255,255,255,0.06)',
                }}
              >
                <FaFacebook size={22} />
                <span>Facebook</span>
              </Link>
            </Flex>

            <Box borderTopWidth="1px" borderTopColor="gray.700" w="100%" pt={6}>
              <Text fontSize="xs" color="gray.500">
                © 2026 Julia Ortiz Luis National High School. All Rights Reserved.
              </Text>
            </Box>
          </VStack>
        </FadeIn>
      </Container>
    </Box>
  );
};

export default Footer;
