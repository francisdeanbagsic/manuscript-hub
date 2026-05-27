import React from 'react';
import { Box, VStack, HStack, Heading, Text, Badge, Icon } from '@chakra-ui/react';
import { DASHBOARD_THEME, HISTORY_CARD_TONE, type HistoryCardTone } from '../../data/dashboardTheme';

export interface HistoryCardField {
  label: string;
  value: string;
}

interface HistoryCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  tone?: HistoryCardTone;
  timestamp?: string;
  icon?: React.ElementType;
  fields?: HistoryCardField[];
  body?: string;
  bodyLabel?: string;
  footer?: React.ReactNode;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const HistoryCard: React.FC<HistoryCardProps> = ({
  title,
  subtitle,
  badge,
  tone = 'neutral',
  timestamp,
  icon: IconComponent,
  fields = [],
  body,
  bodyLabel = 'Details',
  footer,
}) => {
  const palette = HISTORY_CARD_TONE[tone];

  return (
    <Box
      role="article"
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="2xl"
      overflow="hidden"
      boxShadow="0 8px 28px rgba(15, 23, 42, 0.08)"
      transition="transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
      _hover={{
        transform: 'translateY(-2px)',
        boxShadow: '0 14px 36px rgba(15, 23, 42, 0.12)',
        borderColor: `${palette.accent}55`,
      }}
    >
      <Box h="4px" bg={palette.accent} />

      <Box p={{ base: 5, md: 6 }}>
        <VStack gap={4} align="stretch">
          <HStack justify="space-between" align="flex-start" flexWrap="wrap" gap={3}>
            <HStack gap={4} align="flex-start" flex={1} minW={0}>
              <Box
                w="52px"
                h="52px"
                flexShrink={0}
                borderRadius="xl"
                bg={palette.avatarBg}
                border="2px solid"
                borderColor={`${palette.accent}33`}
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                {IconComponent ? (
                  <Icon as={IconComponent} boxSize={6} color={palette.accent} />
                ) : (
                  <Text fontSize="md" fontWeight="800" color={palette.accent} letterSpacing="0.02em">
                    {getInitials(title)}
                  </Text>
                )}
              </Box>

              <VStack gap={1} align="start" flex={1} minW={0}>
                <Heading size="md" color={DASHBOARD_THEME.text} lineClamp={2}>
                  {title}
                </Heading>
                {subtitle && (
                  <Text fontSize="sm" color={DASHBOARD_THEME.textMuted} lineClamp={1}>
                    {subtitle}
                  </Text>
                )}
              </VStack>
            </HStack>

            <VStack gap={2} align={{ base: 'start', sm: 'end' }} flexShrink={0}>
              {badge && (
                <Badge
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight="700"
                  textTransform="capitalize"
                  bg={palette.badgeBg}
                  color={palette.badgeColor}
                  border="1px solid"
                  borderColor={`${palette.accent}33`}
                >
                  {badge}
                </Badge>
              )}
              {timestamp && (
                <Text fontSize="xs" fontWeight="600" color={DASHBOARD_THEME.textMuted} whiteSpace="nowrap">
                  {timestamp}
                </Text>
              )}
            </VStack>
          </HStack>

          {fields.length > 0 && (
            <Box
              display="grid"
              gridTemplateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)' }}
              gap={3}
              p={4}
              borderRadius="xl"
              bg="gray.50"
              border="1px solid"
              borderColor="gray.100"
            >
              {fields.map((field) => (
                <Box key={field.label}>
                  <Text
                    fontSize="xs"
                    fontWeight="700"
                    color={DASHBOARD_THEME.textMuted}
                    textTransform="uppercase"
                    letterSpacing="0.06em"
                    mb={1}
                  >
                    {field.label}
                  </Text>
                  <Text fontSize="sm" fontWeight="600" color={DASHBOARD_THEME.text} lineClamp={2}>
                    {field.value}
                  </Text>
                </Box>
              ))}
            </Box>
          )}

          {body && (
            <Box
              p={4}
              borderRadius="xl"
              bg="white"
              border="1px solid"
              borderColor="gray.200"
              borderLeft="4px solid"
              borderLeftColor={palette.accent}
              maxH="280px"
              overflowY="auto"
              className="custom-scrollbar"
            >
              <Text
                fontSize="xs"
                fontWeight="700"
                color={DASHBOARD_THEME.textMuted}
                textTransform="uppercase"
                letterSpacing="0.06em"
                mb={2}
              >
                {bodyLabel}
              </Text>
              <Text fontSize="sm" color={DASHBOARD_THEME.text} lineHeight="1.75" whiteSpace="pre-wrap">
                {body}
              </Text>
            </Box>
          )}

          {footer && (
            <Box pt={1} borderTop="1px solid" borderColor="gray.100">
              {footer}
            </Box>
          )}
        </VStack>
      </Box>
    </Box>
  );
};

export default HistoryCard;
