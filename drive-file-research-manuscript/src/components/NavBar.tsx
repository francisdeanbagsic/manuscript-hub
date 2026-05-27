import React, { useEffect } from 'react';
import { Box, Flex, Button, Heading, useDisclosure, Stack } from '@chakra-ui/react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', to: { pathname: '/', hash: '#home' } },
  { label: 'Categories', to: { pathname: '/', hash: '#categories' } },
  { label: 'About', to: { pathname: '/', hash: '#about' } },
] as const;

const NavBar: React.FC = () => {
  const { open, onToggle, onClose } = useDisclosure();
  const location = useLocation();
  const bg = 'rgba(8, 12, 28, 0.82)';

  useEffect(() => {
    onClose();
  }, [location.pathname, location.hash, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkButton = (label: string, fullWidth = false) => (
    <Button
      w={fullWidth ? '100%' : undefined}
      variant="ghost"
      size={fullWidth ? 'md' : 'sm'}
      justifyContent={fullWidth ? 'flex-start' : 'center'}
      borderRadius="lg"
      fontWeight="500"
      letterSpacing="0.02em"
      css={{
        color: 'rgba(255, 255, 255, 0.94)',
        minH: fullWidth ? '44px' : undefined,
        _hover: { bg: 'rgba(255,255,255,0.12)' },
        _active: { bg: 'rgba(255,255,255,0.18)' },
      }}
    >
      {label}
    </Button>
  );

  return (
    <Box
      as="header"
      position="fixed"
      top={{ base: 'calc(0.5rem + var(--safe-top))', md: '1rem' }}
      left="50%"
      w={{ base: 'calc(100% - 1rem)', sm: '92%', md: '90%' }}
      maxW="1200px"
      zIndex={1000}
      borderRadius={{ base: 'xl', md: '2xl' }}
      boxShadow="0 8px 32px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(99, 102, 241, 0.15)"
      css={{
        transform: 'translateX(-50%)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
      }}
      bg={bg}
    >
      <Flex
        as="nav"
        align="center"
        justify="space-between"
        px={{ base: 3, md: 5 }}
        py={{ base: 2.5, md: 3 }}
        gap={2}
      >
        <Link to="/" style={{ textDecoration: 'none', flex: 1, minWidth: 0 }}>
          <Heading
            size={{ base: 'xs', sm: 'sm', md: 'md' }}
            fontFamily="var(--font-display)"
            fontWeight="700"
            letterSpacing="-0.02em"
            lineHeight="1.2"
            color="white"
            css={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              maxW: { base: '11rem', sm: '14rem', md: 'none' },
            }}
          >
            <Box as="span" display={{ base: 'inline', md: 'none' }}>
              Research Manuscript
            </Box>
            <Box as="span" display={{ base: 'none', md: 'inline' }}>
              JOLNHS manuscript hub
            </Box>
          </Heading>
        </Link>

        <Button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={onToggle}
          variant="ghost"
          display={{ base: 'inline-flex', md: 'none' }}
          minW="44px"
          minH="44px"
          p={0}
          borderRadius="lg"
          css={{ color: 'white' }}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </Button>

        <Flex align="center" gap={{ md: 1, lg: 2 }} display={{ base: 'none', md: 'flex' }}>
          {navLinks.map(({ label, to }) => (
            <Link key={label} to={to} style={{ textDecoration: 'none' }}>
              {linkButton(label)}
            </Link>
          ))}
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <Button
              size="sm"
              variant="solid"
              ml={2}
              borderRadius="lg"
              fontWeight="600"
              bg="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
              color="white"
              css={{
                border: '1px solid rgba(139, 92, 246, 0.4)',
                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.35)',
                _hover: {
                  transform: 'translateY(-1px)',
                  boxShadow: '0 8px 28px rgba(139, 92, 246, 0.45)',
                },
                transition: 'all 0.25s ease',
              }}
            >
              Admin Login
            </Button>
          </Link>
        </Flex>
      </Flex>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <Stack
              px={3}
              pb={4}
              pt={1}
              gap={1}
              display={{ md: 'none' }}
              borderTop="1px solid rgba(255, 255, 255, 0.08)"
            >
              {navLinks.map(({ label, to }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.25 }}
                >
                  <Link to={to} style={{ textDecoration: 'none' }} onClick={onClose}>
                    {linkButton(label, true)}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.25 }}
                style={{ marginTop: '0.5rem' }}
              >
                <Link to="/login" style={{ textDecoration: 'none' }} onClick={onClose}>
                  <Button
                    w="100%"
                    minH="44px"
                    borderRadius="lg"
                    fontWeight="600"
                    bg="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
                    color="white"
                  >
                    Admin Login
                  </Button>
                </Link>
              </motion.div>
            </Stack>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default NavBar;
