import React from 'react';
import { Box, Text, Icon } from '@chakra-ui/react';
import { DASHBOARD_THEME } from '../../data/dashboardTheme';

interface EmptyStateProps {
  message: string;
  icon?: React.ElementType;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, icon: IconComponent }) => (
  <Box
    border="2px dashed"
    borderColor="gray.300"
    borderRadius="2xl"
    p={{ base: 10, md: 12 }}
    textAlign="center"
    bg="white"
    boxShadow="inset 0 2px 12px rgba(15, 23, 42, 0.04)"
  >
    {IconComponent && (
      <Box
        mx="auto"
        mb={4}
        w="56px"
        h="56px"
        borderRadius="full"
        bg={`${DASHBOARD_THEME.primary}14`}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Icon as={IconComponent} boxSize={7} color={DASHBOARD_THEME.primary} />
      </Box>
    )}
    <Text color={DASHBOARD_THEME.textMuted} fontSize="md" lineHeight="1.7" maxW="md" mx="auto">
      {message}
    </Text>
  </Box>
);

export default EmptyState;
