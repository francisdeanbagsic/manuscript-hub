import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Input,
  Button,
  Flex,
  Textarea,
  Badge,
  HStack,
  VStack,
} from '@chakra-ui/react';
import { FaFilePdf } from 'react-icons/fa';
import SearchInput from '../components/SearchInput';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../api/client';
import { IoMdArrowRoundBack } from 'react-icons/io';
import FadeIn from '../components/motion/FadeIn';
import { getCategoryBySlug, RESEARCH_CATEGORIES } from '../data/categories';

interface Doc {
  _id: string;
  title: string;
  authors: string;
  datePublished: string;
  proponent: string;
  category?: string;
  description?: string;
  status?: string;
  fileUrl?: string;
  fileName?: string;
}

const Categories: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const theme = getCategoryBySlug(category);
  const normalizedCategory = category?.toLowerCase().trim();
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Doc | null>(null);
  const [documents, setDocuments] = useState<Doc[]>([]);
  const [requestName, setRequestName] = useState('');
  const [requestEmail, setRequestEmail] = useState('');
  const [requestReason, setRequestReason] = useState('');

  const primary = theme?.primary ?? '#6366f1';
  const accent = theme?.accent ?? '#8b5cf6';
  const primaryMuted = theme?.primaryMuted ?? 'rgba(99, 102, 241, 0.12)';

  useEffect(() => {
    window.scrollTo(0, 0);
    setPage(1);
    setSearchTerm('');
  }, [category]);

  useEffect(() => {
    const loadDocs = async () => {
      try {
        const docs = await api.getDocuments();
        setDocuments(docs);
      } catch (error) {
        console.error('Failed to load documents', error);
      }
    };
    loadDocs();
  }, []);

  const docs = useMemo(
    () =>
      documents.filter(
        (d) =>
          !normalizedCategory ||
          d.category?.toLowerCase().trim().includes(normalizedCategory)
      ),
    [documents, normalizedCategory]
  );

  const filtered = useMemo(
    () =>
      docs.filter(
        (d) =>
          d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.authors?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.description?.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [docs, searchTerm]
  );

  const perPage = 9;
  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  const openRequestModal = (doc: Doc) => {
    setSelectedDoc(doc);
    setIsOpen(true);
  };

  return (
    <>
      <Box minH="100dvh" bg="#f8fafc">
        {/* Themed hero header */}
        <Box
          pt={{ base: 'calc(5.5rem + var(--safe-top))', md: 'calc(7rem + var(--safe-top))' }}
          pb={{ base: 8, md: 12 }}
          px="var(--page-gutter)"
          position="relative"
          overflow="hidden"
          css={{
            background: theme
              ? `linear-gradient(135deg, ${theme.primary} 0%, ${theme.accent} 55%, #0f172a 100%)`
              : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 55%, #0f172a 100%)',
          }}
        >
          <Box
            position="absolute"
            top="-20%"
            right="-10%"
            w="400px"
            h="400px"
            borderRadius="full"
            bg="rgba(255,255,255,0.08)"
            pointerEvents="none"
          />

          <Container maxW="container.xl" px={0} position="relative" zIndex={1}>
            <FadeIn>
              <Link to="/#categories" style={{ textDecoration: 'none' }}>
                <Button
                  variant="ghost"
                  size="sm"
                  mb={6}
                  color="white"
                  borderRadius="lg"
                  _hover={{ bg: 'rgba(255,255,255,0.12)' }}
                >
                  <IoMdArrowRoundBack style={{ marginRight: '6px' }} />
                  All categories
                </Button>
              </Link>
            </FadeIn>

            <FadeIn delay={0.05}>
              <HStack gap={3} mb={4} flexWrap="wrap">
                {theme && (
                  <Badge
                    bg="rgba(255,255,255,0.2)"
                    color="white"
                    px={3}
                    py={1}
                    borderRadius="lg"
                    fontSize="sm"
                    backdropFilter="blur(8px)"
                  >
                    {theme.icon} {theme.label}
                  </Badge>
                )}
                <Badge bg="rgba(255,255,255,0.15)" color="white" borderRadius="lg" fontSize="sm">
                  {filtered.length} manuscript{filtered.length !== 1 ? 's' : ''}
                </Badge>
              </HStack>

              <Heading
                size={{ base: 'xl', md: '3xl' }}
                color="white"
                fontFamily="var(--font-display)"
                mb={3}
                textTransform="capitalize"
              >
                {theme?.label ?? normalizedCategory ?? 'Research'} Collection
              </Heading>

              <Text
                color="rgba(255,255,255,0.88)"
                fontSize={{ base: 'sm', md: 'md' }}
                maxW="720px"
                lineHeight="1.7"
                mb={6}
              >
                {theme?.longDescription ??
                  'Browse research manuscripts in this category. Use search to find titles, authors, or topics.'}
              </Text>

              {/* Category quick-switch */}
              <HStack gap={2} flexWrap="wrap">
                {RESEARCH_CATEGORIES.map((c) => {
                  const isActive = c.id === theme?.id;
                  return (
                    <Link key={c.id} to={`/categories/${c.id}`} style={{ textDecoration: 'none' }}>
                      <Button
                        size="sm"
                        borderRadius="full"
                        fontWeight="600"
                        bg={isActive ? 'white' : 'rgba(255,255,255,0.12)'}
                        color={isActive ? c.primary : 'white'}
                        border="1px solid"
                        borderColor={isActive ? 'white' : 'rgba(255,255,255,0.25)'}
                        _hover={{
                          bg: isActive ? 'white' : 'rgba(255,255,255,0.2)',
                        }}
                      >
                        {c.icon} {c.label}
                      </Button>
                    </Link>
                  );
                })}
              </HStack>
            </FadeIn>
          </Container>
        </Box>

        {/* Main content */}
        <Box px="var(--page-gutter)" pb={{ base: 10, md: 16 }} mt={{ base: -4, md: -6 }}>
          <Container maxW="container.xl" px={0}>
            <FadeIn>
              <Box mb={8}>
                <SearchInput
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by title, author, or topic..."
                  onClear={() => setSearchTerm('')}
                />
              </Box>
            </FadeIn>

            {paged.length === 0 ? (
              <FadeIn>
                <Box
                  textAlign="center"
                  py={16}
                  px={6}
                  bg="white"
                  borderRadius="2xl"
                  border="1px dashed"
                  borderColor="gray.200"
                >
                  <Text fontSize="4xl" mb={4}>
                    {theme?.icon ?? '📄'}
                  </Text>
                  <Heading size="md" mb={2} color="gray.800">
                    No documents found
                  </Heading>
                  <Text color="gray.500" mb={6} maxW="400px" mx="auto">
                    {searchTerm
                      ? `No results for "${searchTerm}". Try a different keyword.`
                      : `There are no ${theme?.label?.toLowerCase() ?? ''} manuscripts uploaded yet.`}
                  </Text>
                  <Link to="/#categories">
                    <Button
                      borderRadius="lg"
                      bg={primary}
                      color="white"
                      _hover={{ opacity: 0.9 }}
                    >
                      Browse other categories
                    </Button>
                  </Link>
                </Box>
              </FadeIn>
            ) : (
              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: 5, md: 6 }}>
                {paged.map((d, i) => (
                  <FadeIn key={d._id} delay={i * 0.04} direction="up">
                    <Box
                      bg="white"
                      borderRadius="xl"
                      overflow="hidden"
                      border="1px solid"
                      borderColor="gray.100"
                      boxShadow="0 4px 20px rgba(15, 23, 42, 0.06)"
                      transition="all 0.25s ease"
                      cursor="pointer"
                      onClick={() => openRequestModal(d)}
                      _hover={{
                        transform: 'translateY(-4px)',
                        boxShadow: `0 16px 40px ${primary}22`,
                        borderColor: `${primary}44`,
                      }}
                      _active={{ transform: 'scale(0.99)' }}
                      display="flex"
                      flexDirection="column"
                      h="100%"
                    >
                      <Box h="4px" bgGradient={theme?.gradient ?? 'linear(90deg, #6366f1, #8b5cf6)'} />
                      <Box p={{ base: 5, md: 6 }} flex={1} display="flex" flexDirection="column">
                        <Flex align="flex-start" justify="space-between" mb={4} gap={2}>
                          <Box
                            w="44px"
                            h="44px"
                            borderRadius="lg"
                            bg={primaryMuted}
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            fontWeight="700"
                            fontSize="lg"
                            color={primary}
                            flexShrink={0}
                          >
                            {d.authors?.charAt(0)?.toUpperCase() ?? '?'}
                          </Box>
                          <Box color={primary} opacity={0.85}>
                            <FaFilePdf size={22} />
                          </Box>
                        </Flex>

                        <Heading size="sm" mb={2} color="gray.900" lineClamp={2}>
                          {d.title}
                        </Heading>

                        <Text
                          fontSize="sm"
                          color="gray.600"
                          mb={4}
                          lineClamp={3}
                          flex={1}
                          lineHeight="1.55"
                        >
                          {d.description || 'No description provided.'}
                        </Text>

                        <VStack align="stretch" gap={1} mt="auto">
                          <Text fontSize="xs" color="gray.500" fontWeight="500">
                            {d.authors}
                          </Text>
                          <Flex justify="space-between" align="center" flexWrap="wrap" gap={2}>
                            <Text fontSize="xs" color="gray.400">
                              {d.datePublished
                                ? new Date(d.datePublished).toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                  })
                                : '—'}
                            </Text>
                            <Text fontSize="xs" fontWeight="700" color={primary}>
                              Request download →
                            </Text>
                          </Flex>
                        </VStack>
                      </Box>
                    </Box>
                  </FadeIn>
                ))}
              </SimpleGrid>
            )}

            {totalPages > 1 && (
              <Flex
                mt={10}
                justify="center"
                align="center"
                gap={2}
                flexWrap="wrap"
              >
                <Button
                  size="sm"
                  variant="outline"
                  borderRadius="lg"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  borderColor="gray.200"
                >
                  Previous
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (num) =>
                      num === 1 ||
                      num === totalPages ||
                      Math.abs(num - page) <= 1
                  )
                  .map((num, idx, arr) => {
                    const prev = arr[idx - 1];
                    const showEllipsis = prev !== undefined && num - prev > 1;
                    return (
                      <React.Fragment key={num}>
                        {showEllipsis && (
                          <Text color="gray.400" px={1}>
                            …
                          </Text>
                        )}
                        <Button
                          size="sm"
                          minW="40px"
                          borderRadius="lg"
                          variant={num === page ? 'solid' : 'outline'}
                          bg={num === page ? primary : 'white'}
                          color={num === page ? 'white' : 'gray.700'}
                          borderColor={num === page ? primary : 'gray.200'}
                          onClick={() => setPage(num)}
                        >
                          {num}
                        </Button>
                      </React.Fragment>
                    );
                  })}
                <Button
                  size="sm"
                  variant="outline"
                  borderRadius="lg"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  borderColor="gray.200"
                >
                  Next
                </Button>
              </Flex>
            )}
          </Container>
        </Box>
      </Box>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              style={{ width: '100%', maxWidth: 520 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Box
                bg="white"
                borderRadius={{ base: '2xl 2xl 0 0', sm: '2xl' }}
                overflow="hidden"
                maxH={{ base: '90dvh', sm: 'auto' }}
                boxShadow="2xl"
              >
                <Box
                  px={{ base: 5, md: 6 }}
                  py={5}
                  css={{
                    background: theme
                      ? `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`
                      : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  }}
                >
                  <Heading size="md" color="white" mb={1}>
                    Request Download
                  </Heading>
                  <Text fontSize="sm" color="rgba(255,255,255,0.85)" lineClamp={2}>
                    {selectedDoc?.title}
                  </Text>
                </Box>

                <Box
                  p={{ base: 5, md: 6 }}
                  overflowY="auto"
                  maxH={{ base: 'calc(90dvh - 120px)', sm: 'none' }}
                >
                  <VStack gap={4} align="stretch">
                    <Box>
                      <Text fontWeight="600" fontSize="sm" mb={2} color="gray.700">
                        Your name
                      </Text>
                      <Input
                        className="light-surface"
                        value={requestName}
                        onChange={(e) => setRequestName(e.target.value)}
                        placeholder="Full name"
                        bg="white"
                        color="gray.900"
                        borderRadius="lg"
                        minH="44px"
                        fontSize={{ base: '16px', md: 'md' }}
                        _placeholder={{ color: 'gray.400' }}
                        _focus={{ borderColor: primary, boxShadow: `0 0 0 3px ${primaryMuted}` }}
                      />
                    </Box>
                    <Box>
                      <Text fontWeight="600" fontSize="sm" mb={2} color="gray.700">
                        Email address
                      </Text>
                      <Input
                        className="light-surface"
                        type="email"
                        value={requestEmail}
                        onChange={(e) => setRequestEmail(e.target.value)}
                        placeholder="you@school.edu"
                        bg="white"
                        color="gray.900"
                        borderRadius="lg"
                        minH="44px"
                        fontSize={{ base: '16px', md: 'md' }}
                        _placeholder={{ color: 'gray.400' }}
                        _focus={{ borderColor: primary, boxShadow: `0 0 0 3px ${primaryMuted}` }}
                      />
                    </Box>
                    <Box>
                      <Text fontWeight="600" fontSize="sm" mb={2} color="gray.700">
                        Reason for download
                      </Text>
                      <Textarea
                        className="light-surface"
                        value={requestReason}
                        onChange={(e) => setRequestReason(e.target.value)}
                        placeholder="Briefly explain how you will use this manuscript..."
                        bg="white"
                        color="gray.900"
                        minH="100px"
                        borderRadius="lg"
                        fontSize={{ base: '16px', md: 'md' }}
                        _placeholder={{ color: 'gray.400' }}
                        _focus={{ borderColor: primary, boxShadow: `0 0 0 3px ${primaryMuted}` }}
                      />
                    </Box>
                  </VStack>

                  <Flex gap={3} justifyContent="flex-end" mt={6} flexWrap="wrap">
                    <Button
                      variant="ghost"
                      borderRadius="lg"
                      onClick={() => {
                        setIsOpen(false);
                        setRequestName('');
                        setRequestEmail('');
                        setRequestReason('');
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      borderRadius="lg"
                      bg={primary}
                      color="white"
                      fontWeight="600"
                      _hover={{ bg: accent }}
                      onClick={async () => {
                        if (!requestName || !requestEmail || !requestReason || !selectedDoc) {
                          alert('Please fill in all fields before submitting.');
                          return;
                        }
                        try {
                          await api.createApproval({
                            name: requestName,
                            email: requestEmail,
                            documentTitle: selectedDoc.title,
                            reason: requestReason,
                            documentId: selectedDoc._id,
                            fileUrl: selectedDoc.fileUrl,
                            fileName: selectedDoc.fileName,
                          });
                          alert('Request submitted successfully.');
                        } catch (error) {
                          console.error('Failed to submit request', error);
                          alert('Failed to submit request. Please try again.');
                          return;
                        }
                        setIsOpen(false);
                        setRequestName('');
                        setRequestEmail('');
                        setRequestReason('');
                      }}
                    >
                      Submit request
                    </Button>
                  </Flex>
                </Box>
              </Box>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Categories;
