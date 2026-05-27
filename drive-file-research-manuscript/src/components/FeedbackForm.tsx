import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Input,
  Textarea,
  Button,
  Badge,
  SimpleGrid,
  Field,
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiMail, FiMessageSquare, FiSend, FiCheckCircle } from 'react-icons/fi';
import FadeIn from './motion/FadeIn';
import { addFeedback } from '../utils/feedbackStorage';
import { api } from '../api/client';

const MAX_MESSAGE_LENGTH = 1000;

interface FeedbackFormProps {
  onFeedbackSubmit?: (feedback: {
    name: string;
    email: string;
    message: string;
    createdAt: string;
  }) => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onFeedbackSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const errors = {
    name: !name.trim() ? 'Please enter your name' : name.trim().length < 2 ? 'Name is too short' : '',
    email: !email.trim()
      ? 'Please enter your email'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? 'Enter a valid email address'
        : '',
    message: !message.trim()
      ? 'Please enter your message'
      : message.trim().length < 10
        ? 'Message should be at least 10 characters'
        : '',
  };

  const isValid = !errors.name && !errors.email && !errors.message;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!isValid || submitting) return;

    setSubmitting(true);
    setSubmitError('');

    const item = addFeedback({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    try {
      await api.sendEmail({
        to: item.email,
        subject: 'Thank you for your feedback',
        text: `Hello ${item.name},\n\nThank you for submitting your feedback to The Compendium (JOLNHS). We received the following message:\n\n${item.message}\n\nWe will review it and get back to you if needed.\n\nBest regards,\nJulia Ortiz Luis National High School`,
      });
    } catch (error) {
      console.error('Failed to send confirmation email', error);
    }

    onFeedbackSubmit?.({
      name: item.name,
      email: item.email,
      message: item.message,
      createdAt: item.createdAt,
    });
    setSubmitting(false);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTouched({ name: false, email: false, message: false });
  };

  const fieldShell = {
    w: '100%',
    bg: 'rgba(255,255,255,0.08)',
    border: '1px solid',
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: 'xl',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    _focusWithin: {
      borderColor: 'rgba(165, 180, 252, 0.65)',
      boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.25)',
    },
  };

  const inputStyles = {
    flex: 1,
    w: '100%',
    minW: 0,
    bg: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: { base: '16px', md: 'md' },
    px: 0,
    _placeholder: { color: 'rgba(255,255,255,0.4)' },
    _focus: { outline: 'none', boxShadow: 'none' },
    css: { WebkitTextFillColor: 'white' },
  };

  return (
    <Box
      as="section"
      id="feedback"
      className="page-section"
      position="relative"
      overflow="hidden"
      css={{
        background: 'linear-gradient(160deg, #0a0f1c 0%, #1e1b4b 48%, #4338ca 100%)',
      }}
    >
      <Box
        position="absolute"
        top="-25%"
        left="-5%"
        w={{ base: '300px', md: '520px' }}
        h={{ base: '300px', md: '520px' }}
        borderRadius="full"
        bg="rgba(99, 102, 241, 0.2)"
        filter="blur(70px)"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-20%"
        right="-8%"
        w={{ base: '260px', md: '440px' }}
        h={{ base: '260px', md: '440px' }}
        borderRadius="full"
        bg="rgba(139, 92, 246, 0.16)"
        filter="blur(60px)"
        pointerEvents="none"
      />

      <Container
        maxW="container.xl"
        px="var(--page-gutter)"
        py={{ base: 10, md: 14, lg: 16 }}
        position="relative"
        zIndex={1}
      >
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 10, lg: 14 }} alignItems="center">
          <FadeIn>
            <VStack align="stretch" gap={6}>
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
                We value your voice
              </Badge>

              <Heading
                as="h2"
                size={{ base: '2xl', md: '3xl' }}
                color="white"
                fontFamily="var(--font-display)"
                lineHeight="1.15"
              >
                Share your feedback
              </Heading>

              <Text color="rgba(255,255,255,0.75)" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.7">
                Help us improve The Compendium. Whether you have suggestions, questions about a manuscript, or
                ideas for the platform—we read every message.
              </Text>

              <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3}>
                {[
                  { label: 'Response time', value: 'Within 2–3 school days' },
                  { label: 'Your privacy', value: 'Email used only to reply' },
                ].map((item) => (
                  <Box
                    key={item.label}
                    p={4}
                    borderRadius="xl"
                    border="1px solid rgba(255,255,255,0.12)"
                    bg="rgba(255,255,255,0.05)"
                  >
                    <Text fontSize="xs" color="rgba(255,255,255,0.55)" textTransform="uppercase" letterSpacing="0.05em" mb={1}>
                      {item.label}
                    </Text>
                    <Text fontSize="sm" color="white" fontWeight="600">
                      {item.value}
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>
            </VStack>
          </FadeIn>

          <FadeIn delay={0.08} className="feedback-form-column">
            <Box
              as="form"
              onSubmit={handleSubmit}
              w="100%"
              p={{ base: 6, md: 8 }}
              borderRadius="2xl"
              border="1px solid rgba(255,255,255,0.14)"
              bg="rgba(255,255,255,0.07)"
              css={{ backdropFilter: 'blur(16px)' }}
              boxShadow="0 24px 60px rgba(0,0,0,0.25)"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <VStack gap={5} py={{ base: 6, md: 10 }} textAlign="center">
                      <Box
                        w="72px"
                        h="72px"
                        borderRadius="full"
                        bg="rgba(16, 185, 129, 0.2)"
                        border="1px solid rgba(16, 185, 129, 0.4)"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <FiCheckCircle size={36} color="#34d399" />
                      </Box>
                      <Heading size="lg" color="white" fontFamily="var(--font-display)">
                        Thank you!
                      </Heading>
                      <Text color="rgba(255,255,255,0.75)" fontSize="md" lineHeight="1.7" maxW="sm">
                        Your feedback was received. A confirmation may be sent to your email. Our team will
                        review your message soon.
                      </Text>
                      <Button
                        type="button"
                        variant="outline"
                        borderColor="rgba(255,255,255,0.3)"
                        color="white"
                        borderRadius="xl"
                        minH="48px"
                        w="100%"
                        _hover={{ bg: 'rgba(255,255,255,0.1)' }}
                        onClick={() => setSubmitted(false)}
                      >
                        Send another message
                      </Button>
                    </VStack>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ width: '100%' }}
                  >
                    <VStack gap={5} align="stretch" w="100%">
                      <Field.Root invalid={touched.name && !!errors.name} w="100%">
                        <Field.Label color="rgba(255,255,255,0.85)" fontSize="sm" fontWeight="600" mb={2}>
                          Full name
                        </Field.Label>
                        <HStack {...fieldShell} px={4} gap={3} align="center" w="100%">
                          <Box flexShrink={0} display="flex" alignItems="center">
                            <FiUser color="rgba(255,255,255,0.5)" size={18} />
                          </Box>
                          <Input
                            placeholder="e.g. Juan Dela Cruz"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                            aria-invalid={touched.name && !!errors.name}
                            minH="48px"
                            {...inputStyles}
                          />
                        </HStack>
                        {touched.name && errors.name && (
                          <Field.ErrorText mt={1.5}>{errors.name}</Field.ErrorText>
                        )}
                      </Field.Root>

                      <Field.Root invalid={touched.email && !!errors.email} w="100%">
                        <Field.Label color="rgba(255,255,255,0.85)" fontSize="sm" fontWeight="600" mb={2}>
                          Email address
                        </Field.Label>
                        <HStack {...fieldShell} px={4} gap={3} align="center" w="100%">
                          <Box flexShrink={0} display="flex" alignItems="center">
                            <FiMail color="rgba(255,255,255,0.5)" size={18} />
                          </Box>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                            aria-invalid={touched.email && !!errors.email}
                            minH="48px"
                            {...inputStyles}
                          />
                        </HStack>
                        {touched.email && errors.email && (
                          <Field.ErrorText mt={1.5}>{errors.email}</Field.ErrorText>
                        )}
                      </Field.Root>

                      <Field.Root invalid={touched.message && !!errors.message} w="100%">
                        <HStack justify="space-between" mb={2}>
                          <Field.Label color="rgba(255,255,255,0.85)" fontSize="sm" fontWeight="600" m={0}>
                            Your message
                          </Field.Label>
                          <Text fontSize="xs" color="rgba(255,255,255,0.45)">
                            {message.length}/{MAX_MESSAGE_LENGTH}
                          </Text>
                        </HStack>
                        <HStack {...fieldShell} px={4} py={3} gap={3} align="start" w="100%">
                          <Box pt={2} flexShrink={0}>
                            <FiMessageSquare color="rgba(255,255,255,0.5)" size={18} />
                          </Box>
                          <Textarea
                            placeholder="Tell us what you think, what we can improve, or any questions you have..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE_LENGTH))}
                            onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                            minH="140px"
                            resize="vertical"
                            aria-invalid={touched.message && !!errors.message}
                            {...inputStyles}
                          />
                        </HStack>
                        {touched.message && errors.message && (
                          <Field.ErrorText mt={1.5}>{errors.message}</Field.ErrorText>
                        )}
                      </Field.Root>

                      {submitError && (
                        <Text fontSize="sm" color="#fca5a5" role="alert">
                          {submitError}
                        </Text>
                      )}

                      <Button
                        type="submit"
                        w="100%"
                        minH="52px"
                        borderRadius="xl"
                        bg="white"
                        color="#4338ca"
                        fontWeight="700"
                        fontSize="md"
                        loading={submitting}
                        disabled={!isValid && Object.values(touched).some(Boolean)}
                        _hover={{
                          transform: 'translateY(-2px)',
                          boxShadow: '0 12px 32px rgba(0,0,0,0.25)',
                        }}
                        _disabled={{
                          opacity: 0.55,
                          cursor: 'not-allowed',
                          transform: 'none',
                        }}
                        transition="all 0.25s"
                      >
                        <HStack gap={2}>
                          <FiSend />
                          <span>Submit feedback</span>
                        </HStack>
                      </Button>

                      <Text fontSize="xs" color="rgba(255,255,255,0.45)" textAlign="center" lineHeight="1.5">
                        By submitting, you agree we may contact you at the email provided regarding your
                        message.
                      </Text>
                    </VStack>
                  </motion.div>
                )}
              </AnimatePresence>
            </Box>
          </FadeIn>
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default FeedbackForm;
