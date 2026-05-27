import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  HStack,
  Badge,
  Flex,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import FadeIn from './motion/FadeIn';
import { RESEARCH_CATEGORIES } from '../data/categories';
import { PLATFORM_FEATURES, MISSION_POINTS, ABOUT_THEME } from '../data/about';

const AboutSection: React.FC = () => {
  const { primary, accent } = ABOUT_THEME;

  return (
    <Box
      as="section"
      id="about"
      className="page-section"
      position="relative"
      overflow="hidden"
      css={{
        background: 'linear-gradient(160deg, #0a0f1c 0%, #1e1b4b 42%, #312e81 72%, #1e3a8a 100%)',
      }}
    >
      <Box
        position="absolute"
        top="-20%"
        right="-8%"
        w={{ base: '280px', md: '480px' }}
        h={{ base: '280px', md: '480px' }}
        borderRadius="full"
        bg="rgba(99, 102, 241, 0.18)"
        filter="blur(60px)"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-15%"
        left="-10%"
        w={{ base: '240px', md: '400px' }}
        h={{ base: '240px', md: '400px' }}
        borderRadius="full"
        bg="rgba(139, 92, 246, 0.14)"
        filter="blur(50px)"
        pointerEvents="none"
      />

      <Container
        maxW="container.xl"
        px="var(--page-gutter)"
        py={{ base: 10, md: 14, lg: 16 }}
        position="relative"
        zIndex={1}
      >
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 10, lg: 12 }} alignItems="start">
          {/* Left: narrative */}
          <VStack align="stretch" gap={6}>
            <FadeIn>
              <Badge
                bg="rgba(255,255,255,0.12)"
                color="rgba(255,255,255,0.9)"
                px={3}
                py={1}
                borderRadius="full"
                fontSize="xs"
                fontWeight="600"
                letterSpacing="0.06em"
                textTransform="uppercase"
                w="fit-content"
              >
                Julia Ortiz Luis National High School
              </Badge>
              <Heading
                as="h2"
                size={{ base: '2xl', md: '3xl' }}
                color="white"
                fontFamily="var(--font-display)"
                lineHeight="1.15"
                mt={3}
              >
                About The Compendium
              </Heading>
              <Text color="rgba(255,255,255,0.75)" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.7" mt={3}>
                The school&apos;s official research platform—preserving, publishing, and sharing student manuscripts
                with the community.
              </Text>
            </FadeIn>

            <FadeIn delay={0.06}>
              <Box
                p={{ base: 5, md: 6 }}
                borderRadius="2xl"
                border="1px solid rgba(255,255,255,0.14)"
                bg="rgba(255,255,255,0.06)"
                css={{ backdropFilter: 'blur(12px)' }}
              >
                <Text color="white" fontWeight="600" fontSize={{ base: 'md', md: 'lg' }} mb={3} lineHeight="1.6">
                  <Box as="span" color="#a5b4fc">
                    The Compendium
                  </Box>{' '}
                  is the official research organization of JOLNHS.
                </Text>
                <Text color="rgba(255,255,255,0.8)" fontSize="sm" lineHeight="1.75" mb={3}>
                  Founded through the initiative of <strong>Mrs. Melanie J. Yambot</strong> and supported by{' '}
                  <strong>School Principal IV Racquel C. Diaz</strong>, we compile and promote student research
                  across experimental, descriptive, and developmental studies.
                </Text>
                <Text color="rgba(255,255,255,0.75)" fontSize="sm" lineHeight="1.75">
                  Our mission is to celebrate learner achievement and build a lasting culture of inquiry and
                  innovation.
                </Text>
              </Box>
            </FadeIn>

            <FadeIn delay={0.1}>
              <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
                <Box
                  p={4}
                  borderRadius="xl"
                  bg="rgba(255,255,255,0.05)"
                  borderLeft="3px solid"
                  borderLeftColor={primary}
                >
                  <Text fontSize="xs" fontWeight="700" color="#a5b4fc" textTransform="uppercase" mb={1}>
                    Initiative
                  </Text>
                  <Text color="white" fontWeight="700" fontSize="sm">
                    Mrs. Melanie J. Yambot
                  </Text>
                  <Text color="rgba(255,255,255,0.65)" fontSize="xs" mt={1}>
                    Founder, The Compendium
                  </Text>
                </Box>
                <Box
                  p={4}
                  borderRadius="xl"
                  bg="rgba(255,255,255,0.05)"
                  borderLeft="3px solid"
                  borderLeftColor={accent}
                >
                  <Text fontSize="xs" fontWeight="700" color="#c4b5fd" textTransform="uppercase" mb={1}>
                    Support
                  </Text>
                  <Text color="white" fontWeight="700" fontSize="sm">
                    Racquel C. Diaz
                  </Text>
                  <Text color="rgba(255,255,255,0.65)" fontSize="xs" mt={1}>
                    School Principal IV
                  </Text>
                </Box>
              </SimpleGrid>
            </FadeIn>

            <FadeIn delay={0.14}>
              <HStack gap={2} flexWrap="wrap">
                {RESEARCH_CATEGORIES.map((c) => (
                  <Link key={c.id} to={`/categories/${c.id}`} style={{ textDecoration: 'none' }}>
                    <Badge
                      as="span"
                      px={3}
                      py={1.5}
                      borderRadius="full"
                      bg="rgba(255,255,255,0.1)"
                      color="white"
                      fontSize="xs"
                      fontWeight="600"
                      border="1px solid rgba(255,255,255,0.15)"
                      transition="all 0.2s"
                      _hover={{ bg: c.primary, borderColor: c.primary }}
                    >
                      {c.icon} {c.label}
                    </Badge>
                  </Link>
                ))}
              </HStack>
            </FadeIn>
          </VStack>

          {/* Right: mission + features bento */}
          <VStack align="stretch" gap={5}>
            <FadeIn delay={0.08}>
              <Text
                fontSize="xs"
                fontWeight="700"
                color="rgba(255,255,255,0.5)"
                textTransform="uppercase"
                letterSpacing="wider"
              >
                What we stand for
              </Text>
            </FadeIn>
            {MISSION_POINTS.map((point, i) => (
              <FadeIn key={point.title} delay={0.1 + i * 0.05}>
                <Flex
                  gap={4}
                  p={4}
                  borderRadius="xl"
                  bg="rgba(255,255,255,0.05)"
                  border="1px solid rgba(255,255,255,0.08)"
                  align="flex-start"
                  transition="all 0.25s"
                  _hover={{
                    bg: 'rgba(255,255,255,0.09)',
                    borderColor: 'rgba(99,102,241,0.35)',
                    transform: 'translateX(4px)',
                  }}
                >
                  <Box
                    w="36px"
                    h="36px"
                    flexShrink={0}
                    borderRadius="lg"
                    bg={`${primary}33`}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontWeight="800"
                    color="#c7d2fe"
                    fontSize="sm"
                  >
                    {i + 1}
                  </Box>
                  <Box>
                    <Text color="white" fontWeight="700" fontSize="sm" mb={1}>
                      {point.title}
                    </Text>
                    <Text color="rgba(255,255,255,0.7)" fontSize="xs" lineHeight="1.6">
                      {point.text}
                    </Text>
                  </Box>
                </Flex>
              </FadeIn>
            ))}

            <FadeIn delay={0.22}>
              <Text
                fontSize="xs"
                fontWeight="700"
                color="rgba(255,255,255,0.5)"
                textTransform="uppercase"
                letterSpacing="wider"
                pt={2}
              >
                Platform highlights
              </Text>
            </FadeIn>
            <SimpleGrid columns={{ base: 1, sm: 3, lg: 1 }} gap={3}>
              {PLATFORM_FEATURES.map((feature, i) => (
                <FadeIn key={feature.title} delay={0.24 + i * 0.04}>
                  <HStack
                    gap={3}
                    p={3}
                    borderRadius="xl"
                    bg="rgba(255,255,255,0.04)"
                    border="1px solid rgba(255,255,255,0.08)"
                    align="flex-start"
                    h="100%"
                  >
                    <Box
                      w="40px"
                      h="40px"
                      flexShrink={0}
                      borderRadius="lg"
                      bgGradient={feature.gradient}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontSize="lg"
                    >
                      {feature.icon}
                    </Box>
                    <Box minW={0}>
                      <Text color="white" fontWeight="600" fontSize="xs" mb={0.5}>
                        {feature.title}
                      </Text>
                      <Text color="rgba(255,255,255,0.65)" fontSize="xs" lineHeight="1.5">
                        {feature.description}
                      </Text>
                    </Box>
                  </HStack>
                </FadeIn>
              ))}
            </SimpleGrid>
          </VStack>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default AboutSection;
