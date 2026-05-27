import React, { useState, useEffect } from 'react';
import { Box, VStack, Heading, Text } from '@chakra-ui/react';

interface Card {
  label: string;
  image: string;
}

const cards: Card[] = [
  {
    label: 'Experimental',
    image: 'https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=1920&q=80',
  },
  {
    label: 'Descriptive',
    image: 'https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1920&q=80',
  },
  {
    label: 'Developmental',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=80',
  },
];

const Projects: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const current = cards[index];

  return (
    <Box
      w="100%"
      minH="100vh"
      bgImage={`url('${current.image}')`}
      backgroundPosition="center"
      backgroundSize="cover"
      backgroundRepeat="no-repeat"
      transition="background-image 0.5s ease-in-out"
      position="relative"
    >
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bg="rgba(0,0,0,0.4)"
      />
      <Box
        position="relative"
        display="flex"
        justifyContent="flex-end"
        alignItems="center"
        h="100%"
        p={8}
      >
        <VStack
          bg="rgba(255,255,255,0.2)"
          p={6}
          borderRadius="md"
          gap={3}
          align="flex-end"
          maxW="200px"
          backdropFilter="blur(4px)"
        >
          <Heading as="h2" size="md" color="white">
            {current.label}
          </Heading>
          <Text fontSize="sm" color="white">
            Category
          </Text>
        </VStack>
      </Box>
    </Box>
  );
};

export default Projects;
