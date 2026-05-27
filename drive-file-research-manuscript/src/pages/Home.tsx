import React, { useState, useEffect } from 'react';
import { Box, Container, Heading, Text, VStack, SimpleGrid } from '@chakra-ui/react';
import { useLocation, useNavigate } from 'react-router-dom';
import RotatingCard from '../components/RotatingCard';
import FeedbackForm from '../components/FeedbackForm';
import Footer from '../components/Footer';
import FadeIn from '../components/motion/FadeIn';
import AboutSection from '../components/AboutSection';
import { api } from '../api/client';
import { homeCards, RESEARCH_CATEGORIES } from '../data/categories';
import { scrollToSection } from '../utils/scrollToSection';

const Home: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [documents, setDocuments] = useState<Array<{ category?: string }>>([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash) {
      scrollToSection(location.hash.slice(1));
    }
  }, [location]);

  useEffect(() => {
    // synchronize index change with animation cycle: update at start of each 5s segment
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % homeCards.length);
    }, 4900); // slightly shorter than animation duration
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const docs = await api.getDocuments();
        setDocuments(docs);
      } catch (error) {
        console.error('Failed to load documents for category counts', error);
      }
    };

    fetchDocuments();
  }, []);

  const getCategoryCount = (label: string) =>
    documents.filter((doc) =>
      doc.category?.toLowerCase().trim().includes(label.toLowerCase())
    ).length;

  const currentCard = homeCards[idx];

  return (
    <>
      <Box as="section" id="home" className="page-section" position="relative" w="100%">
      {/* Desktop Hero */}
      <Box
        w="100%"
        minH="100dvh"
        h="100dvh"
        position="relative"
        overflow="hidden"
        display={{ base: 'none', lg: 'flex' }}
        alignItems="center"
        justifyContent="flex-start"
        backgroundImage={`url('${currentCard.image}')`}
        backgroundPosition="center"
        backgroundSize="cover"
        backgroundAttachment="fixed"
        transition="background-image 0.5s ease-in-out"
      >
        {/* Dark overlay gradient on left side for text readability */}
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          zIndex={1}
          css={{
            background: 'linear-gradient(to right, rgba(0, 0, 0, 0.7) 0%, rgba(2, 7, 36, 0.6) 35%, rgba(10, 30, 145, 0.3) 60%, rgba(10, 30, 145, 0.1) 75%, transparent 100%)',
          }}
        />

        <Container maxW="container.xl" zIndex={2} p={0} pt="var(--scroll-padding)" px="var(--page-gutter)">
          <Box display={{ base: 'block', lg: 'flex' }} alignItems="center" justifyContent="space-between">
            {/* left text stack */}
            <VStack
              gap={6}
              textAlign="left"
              color="white"
              w={{ base: '100%', lg: '60%' }}
              maxW="600px"
              css={{
                animation: 'fadeInLeft 1s ease-in-out',
              }}
            >
              <Heading
                as="h1"
                size="4xl"
                fontWeight="bold"
                letterSpacing="tight"
                css={{
                  transform: 'skewX(-5deg)',
                  textShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
                }}
              >
                JOLNHS manuscript hub
              </Heading>

              <Text
                fontSize="2xl"
                fontWeight="light"
                letterSpacing="wide"
                css={{
                  transform: 'skewX(-5deg)',
                  textShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
                }}
              >
                Explore, research, and discover insights from your data
              </Text>
            </VStack>
            {/* card for mobile below text */}
            <Box display={{ base: 'block', lg: 'none' }} w="70%" alignSelf="flex-end" mt={4}>
              <RotatingCard key={idx} card={currentCard} activeIndex={idx} total={homeCards.length} />
            </Box>

            {/* right card only on large screens */}
            <Box display={{ base: 'none', lg: 'block' }} ml={{ lg: 8 }}>
              <RotatingCard key={idx} card={currentCard} activeIndex={idx} total={homeCards.length} />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Mobile Hero */}
      <Box
        w="100%"
        display={{ base: 'flex', lg: 'none' }}
        flexDirection="column"
        minH="100dvh"
        pt="var(--scroll-padding)"
        pb="calc(1rem + var(--safe-bottom))"
        px="var(--page-gutter)"
        bg="linear-gradient(180deg, #0b0f1a 0%, #111827 40%, #1e1b4b 100%)"
        gap={6}
      >
        <FadeIn direction="up" delay={0.05}>
          <VStack gap={3} textAlign="center" color="white" align="stretch">
            <Heading
              as="h1"
              fontSize={{ base: '1.65rem', sm: '2rem' }}
              fontWeight="700"
              fontFamily="var(--font-display)"
              lineHeight="1.15"
              letterSpacing="-0.02em"
              css={{ textShadow: '0 2px 12px rgba(0, 0, 0, 0.4)' }}
            >
              JOLNHS manuscript hub
            </Heading>
            <Text fontSize={{ base: 'sm', sm: 'md' }} color="rgba(255,255,255,0.78)" lineHeight="1.6">
              Explore, research, and discover insights from your data
            </Text>
          </VStack>
        </FadeIn>

        <FadeIn direction="up" delay={0.12}>
          <Box w="100%" px={{ base: 0, sm: 2 }}>
            <RotatingCard key={idx} card={currentCard} activeIndex={idx} total={homeCards.length} />
          </Box>
        </FadeIn>

        <FadeIn direction="up" delay={0.2}>
          <Box
            h="120px"
            borderRadius="2xl"
            overflow="hidden"
            position="relative"
            backgroundImage={`url('${currentCard.image}')`}
            backgroundPosition="center"
            backgroundSize="cover"
            transition="background-image 0.6s ease"
            boxShadow="var(--shadow-soft)"
          >
            <Box
              position="absolute"
              inset={0}
              bg="linear-gradient(90deg, rgba(11,15,26,0.85) 0%, transparent 70%)"
            />
          </Box>
        </FadeIn>
      </Box>
      </Box>

      <Box
        as="section"
        id="categories"
        className="page-section"
        css={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)' }}
      >
        <Container maxW="container.xl" px="var(--page-gutter)" py={{ base: 10, md: 16 }}>
          <FadeIn>
          <VStack gap={4} mb={{ base: 10, md: 16 }} textAlign="center">
            <Heading 
              as="h2" 
              size={{ base: 'xl', md: '2xl' }} 
              color="gray.900"
              fontWeight="bold"
            >
              Research Categories
            </Heading>
            <Box
              w={{ base: '60px', md: '80px' }}
              h="2px"
              bgGradient="linear(to-r, #667eea, #764ba2)"
            />
            <Text 
              fontSize={{ base: 'md', md: 'lg' }} 
              color="gray.600"
              maxW="600px"
            >
              Explore our comprehensive collection of research documents across different study methodologies
            </Text>
          </VStack>
          </FadeIn>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 6, md: 8 }}>
            {RESEARCH_CATEGORIES.map((c, idx) => {
              return (
                <FadeIn key={c.id} delay={idx * 0.08} direction="up">
                <Box
                  className="futuristic-card"
                  role="group"
                  cursor="pointer"
                  onClick={() => navigate(`/categories/${c.id}`)}
                  transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
                  borderRadius="2xl"
                  boxShadow="0 10px 30px rgba(0,0,0,0.15)"
                  css={{ transformStyle: 'preserve-3d' }}
                  _hover={{
                    transform: { base: 'translateY(-4px)', md: 'translateY(-14px) perspective(1000px) rotateY(6deg) rotateX(4deg) scale(1.01)' },
                    boxShadow: '0 30px 70px rgba(102, 126, 234, 0.35), 0 18px 45px rgba(0,0,0,0.25)',
                  }}
                  _active={{ transform: 'scale(0.98)' }}
                >
                  {/* Image Container */}
                  <Box 
                    position="relative" 
                    h="200px"
                    borderRadius="2xl"
                    overflow="visible"
                    mb={0}
                    transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
                    boxShadow="0 8px 20px rgba(0,0,0,0.12)"
                    _hover={{
                      boxShadow: '0 20px 50px rgba(102, 126, 234, 0.35), 0 8px 25px rgba(0,0,0,0.18)',
                    }}
                  >
                    {/* Background Image */}
                    <Box
                      position="absolute"
                      inset={0}
                      bgImage={`url('${c.image}')`}
                      bgSize="cover"
                      bgPos="center"
                      transition="transform 0.4s"
                      _groupHover={{ transform: 'scale(1.15)' }}
                    />

                    {/* Dark Gradient Overlay */}
                    <Box
                      position="absolute"
                      inset={0}
                      bgGradient="linear(to-t, rgba(0,0,0,0.8), rgba(0,0,0,0.2))"
                    />

                    {/* Icon Badge */}
                    <Box
                      position="absolute"
                      top={4}
                      right={4}
                      w="50px"
                      h="50px"
                      borderRadius="xl"
                      bgGradient={c.gradient}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontSize="2xl"
                      boxShadow="0 4px 15px rgba(0,0,0,0.2)"
                    >
                      {c.icon}
                    </Box>  

                    {/* Research Count Badge - Circular (neon) */}
                    <Box
                      className="count-badge"
                      position="absolute"
                      bottom={-8}
                      right={6}
                      w="80px"
                      h="80px"
                      borderRadius="full"
                      bg={c.primary}
                      display="flex"
                      flexDirection="column"
                      alignItems="center"
                      justifyContent="center"
                      boxShadow="0 8px 25px rgba(0,0,0,0.25)"
                      border="4px solid white"
                      zIndex={10}
                    >
                      <Text fontWeight="bold" fontSize="2xl" color="white">
                        {getCategoryCount(c.label)}
                      </Text>
                      <Text fontSize="xs" color="rgba(255,255,255,0.9)" fontWeight="bold" lineHeight="1">
                        Docs
                      </Text>
                    </Box>
                  </Box>

                  {/* Card Content */}
                  <Box
                    className="card-body"
                    bg="white"
                    borderRadius="0 0 2xl 2xl"
                    p={6}
                    pt={12}
                    borderTop="3px solid"
                    borderTopColor={c.primary}
                    transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
                    boxShadow="0 8px 20px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)"
                    _hover={{
                      boxShadow: '0 18px 44px rgba(102, 126, 234, 0.28), inset 0 1px 0 rgba(255,255,255,0.6), 0 0 28px rgba(102, 126, 234, 0.18)',
                      transform: 'translateY(-2px)',
                    }}
                  >
                    <Heading as="h3" size="md" color="gray.900" mb={2} fontWeight="bold">
                      {c.label}
                    </Heading>
                    <Text color="gray.500" fontSize="xs" fontWeight="600" mb={1} textTransform="uppercase" letterSpacing="wider">
                      {c.subtitle}
                    </Text>
                    <Text color="gray.600" fontSize="sm" lineHeight="relaxed" mb={4} lineClamp={3}>
                      {c.description}
                    </Text>
                    <Box
                      display="inline-flex"
                      alignItems="center"
                      gap={2}
                      fontSize="sm"
                      fontWeight="bold"
                      color={c.primary}
                      opacity={{ base: 1, md: 0 }}
                      transition="opacity 0.3s"
                      _groupHover={{ opacity: 1 }}
                    >
                      <span>Explore →</span>
                    </Box>
                  </Box>
                </Box>
                </FadeIn>
              );
            })}
          </SimpleGrid>
        </Container>
      </Box>

      <AboutSection />
      {/* feedback form section */}
      <FeedbackForm />
      
      {/* footer */}
      <Footer />
    </>
  );
};

export default Home;
