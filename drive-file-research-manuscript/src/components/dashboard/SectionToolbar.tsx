import React from 'react';
import { HStack, Text, Button } from '@chakra-ui/react';
import { DASHBOARD_THEME } from '../../data/dashboardTheme';

interface SectionToolbarProps {
  countLabel: string;
  onRefresh?: () => void;
  refreshLabel?: string;
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: 'danger' | 'default';
  };
}

const SectionToolbar: React.FC<SectionToolbarProps> = ({
  countLabel,
  onRefresh,
  refreshLabel = 'Refresh list',
  secondaryAction,
}) => (
  <HStack
    justify="space-between"
    flexWrap="wrap"
    gap={3}
    p={4}
    borderRadius="xl"
    bg="gray.50"
    border="1px solid"
    borderColor="gray.200"
  >
    <Text fontSize="sm" fontWeight="600" color={DASHBOARD_THEME.text}>
      {countLabel}
    </Text>
    <HStack gap={2} flexWrap="wrap">
      {onRefresh && (
        <Button
          size="sm"
          variant="outline"
          borderColor="gray.300"
          bg="white"
          color={DASHBOARD_THEME.text}
          borderRadius="lg"
          fontWeight="600"
          _hover={{ bg: 'gray.50', borderColor: DASHBOARD_THEME.primary }}
          onClick={onRefresh}
        >
          {refreshLabel}
        </Button>
      )}
      {secondaryAction && (
        <Button
          size="sm"
          variant="outline"
          borderRadius="lg"
          fontWeight="600"
          borderColor={secondaryAction.variant === 'danger' ? DASHBOARD_THEME.danger : 'gray.300'}
          bg="white"
          color={secondaryAction.variant === 'danger' ? DASHBOARD_THEME.danger : DASHBOARD_THEME.text}
          _hover={{
            bg: secondaryAction.variant === 'danger' ? `${DASHBOARD_THEME.danger}10` : 'gray.50',
          }}
          onClick={secondaryAction.onClick}
        >
          {secondaryAction.label}
        </Button>
      )}
    </HStack>
  </HStack>
);

export default SectionToolbar;
