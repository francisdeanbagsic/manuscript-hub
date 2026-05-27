import React from 'react';
import { Box, VStack, Text, HStack, Badge } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { HomeCard } from '../data/categories';

interface RotatingCardProps {
  card: HomeCard;
  activeIndex?: number;
  total?: number;
}

const RotatingCard: React.FC<RotatingCardProps> = ({ card, activeIndex = 0, total = 3 }) => {
  return (
    <VStack gap={3} w="100%" align="stretch">
      <Box
        w={{ base: '100%', sm: '320px', md: '380px', lg: '420px' }}
        maxW={{ base: '100%', lg: '420px' }}
        h={{ base: '260px', sm: '300px', md: '380px', lg: '400px' }}
        mx={{ base: 'auto', lg: 0 }}
        position="relative"
        overflow="hidden"
        borderRadius="2xl"
        boxShadow={`0 20px 50px rgba(0, 0, 0, 0.35), 0 0 0 1px ${card.primary}33`}
      >
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          h="3px"
          zIndex={3}
          bgGradient={card.gradient}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '100%',
              height: '100%',
              position: 'absolute',
              inset: 0,
              backgroundImage: `linear-gradient(to top, rgba(8, 12, 28, 0.92) 0%, rgba(8, 12, 28, 0.35) 55%, rgba(8, 12, 28, 0.15) 100%), url('${card.image}')`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              borderRadius: '1rem',
            }}
          >
            <VStack
              position="absolute"
              bottom={0}
              zIndex={2}
              w="100%"
              align="flex-start"
              justify="flex-end"
              pb={{ base: 4, md: 5 }}
              px={{ base: 4, md: 5 }}
              color="white"
              gap={2}
            >
              <HStack gap={2} flexWrap="wrap">
                <Badge
                  bg={card.primary}
                  color="white"
                  fontSize="xs"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  fontWeight="600"
                >
                  {card.icon} {card.label}
                </Badge>
                <Text fontSize="xs" color="rgba(255,255,255,0.7)" fontWeight="500">
                  {card.subtitle}
                </Text>
              </HStack>

              <Text
                fontSize={{ base: 'xs', md: 'sm' }}
                color="rgba(255,255,255,0.9)"
                lineHeight="1.55"
                lineClamp={3}
              >
                {card.description}
              </Text>

              <Link
                to={`/categories/${card.id}`}
                style={{ textDecoration: 'none', marginTop: '4px' }}
              >
                <Text
                  fontSize="xs"
                  fontWeight="700"
                  color={card.accent}
                  css={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    _hover: { textDecoration: 'underline' },
                  }}
                >
                  View {card.label} research →
                </Text>
              </Link>
            </VStack>
          </motion.div>
        </AnimatePresence>
      </Box>

      <HStack justify="center" gap={2} display={{ base: 'flex', lg: 'none' }}>
        {Array.from({ length: total }).map((_, i) => (
          <Box
            key={i}
            w={i === activeIndex ? '20px' : '8px'}
            h="8px"
            borderRadius="full"
            bg={i === activeIndex ? card.primary : 'rgba(255,255,255,0.25)'}
            transition="all 0.35s ease"
          />
        ))}
      </HStack>
    </VStack>
  );
};

export default RotatingCard;
