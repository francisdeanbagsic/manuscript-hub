import React from 'react';
import { Box, Flex, VStack, HStack, Button, Heading, Text, Icon, Badge } from '@chakra-ui/react';
import { FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { DASHBOARD_THEME, SECTION_LABELS } from '../../data/dashboardTheme';

export type DashboardSection =
  | 'overview'
  | 'approvals'
  | 'processingStatus'
  | 'approvalHistory'
  | 'feedbackHistory'
  | 'upload'
  | 'uploaded'
  | 'account';

export interface NavItem {
  id: DashboardSection;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

interface DashboardShellProps {
  activeSection: DashboardSection;
  onSectionChange: (section: DashboardSection) => void;
  navItems: NavItem[];
  adminEmail: string;
  sidebarOpen: boolean;
  onSidebarOpen: () => void;
  onSidebarClose: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const SIDEBAR_W = { base: 'min(280px, 88vw)', md: '260px' };

const DashboardShell: React.FC<DashboardShellProps> = ({
  activeSection,
  onSectionChange,
  navItems,
  adminEmail,
  sidebarOpen,
  onSidebarOpen,
  onSidebarClose,
  onLogout,
  children,
}) => {
  const sectionMeta = SECTION_LABELS[activeSection];

  return (
    <Box minH="100dvh" bg={DASHBOARD_THEME.sidebarBg}>
      {sidebarOpen && (
        <Box
          display={{ base: 'block', md: 'none' }}
          position="fixed"
          inset={0}
          bg="rgba(0,0,0,0.55)"
          zIndex={25}
          onClick={onSidebarClose}
        />
      )}

      <Box
        as="aside"
        position="fixed"
        left={0}
        top={0}
        h="100dvh"
        w={SIDEBAR_W}
        bg={DASHBOARD_THEME.sidebarBg}
        borderRight="1px solid"
        borderColor={DASHBOARD_THEME.sidebarBorder}
        zIndex={30}
        display={{ base: sidebarOpen ? 'block' : 'none', md: 'block' }}
        overflowY="auto"
        className="dashboard-sidebar-scroll"
      >
        <VStack align="stretch" gap={6} p={5} h="100%">
          <HStack justify="space-between" align="flex-start">
            <Box>
              <Heading size="md" color="white" fontFamily="var(--font-display)">
                Admin
              </Heading>
              <Text fontSize="xs" color="rgba(255,255,255,0.55)" mt={1}>
                Research Manuscript
              </Text>
            </Box>
            <Button
              display={{ base: 'flex', md: 'none' }}
              variant="ghost"
              size="sm"
              color="white"
              minW="40px"
              onClick={onSidebarClose}
              aria-label="Close menu"
            >
              <FiX />
            </Button>
          </HStack>

          <Box
            p={3}
            borderRadius="lg"
            bg="rgba(99, 102, 241, 0.12)"
            border="1px solid rgba(99, 102, 241, 0.25)"
          >
            <Text fontSize="xs" color="rgba(255,255,255,0.55)" mb={1}>
              Signed in as
            </Text>
            <Text fontSize="sm" color="white" fontWeight="600" lineClamp={1}>
              {adminEmail || 'Administrator'}
            </Text>
          </Box>

          <VStack align="stretch" gap={1} flex={1}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Button
                  key={item.id}
                  justifyContent="flex-start"
                  w="100%"
                  minH="44px"
                  borderRadius="lg"
                  variant="ghost"
                  bg={isActive ? 'rgba(99, 102, 241, 0.25)' : 'transparent'}
                  color={isActive ? 'white' : 'rgba(255,255,255,0.72)'}
                  fontWeight={isActive ? '600' : '500'}
                  _hover={{ bg: 'rgba(99, 102, 241, 0.15)', color: 'white' }}
                  onClick={() => {
                    onSectionChange(item.id);
                    onSidebarClose();
                  }}
                >
                  <HStack gap={3} w="100%">
                    <Icon as={item.icon} boxSize={4} />
                    <Text flex={1} textAlign="left">
                      {item.label}
                    </Text>
                    {item.badge != null && item.badge > 0 && (
                      <Badge
                        bg={DASHBOARD_THEME.danger}
                        color="white"
                        borderRadius="full"
                        fontSize="xs"
                        minW="20px"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </HStack>
                </Button>
              );
            })}
          </VStack>

          <Button
            w="100%"
            minH="44px"
            borderRadius="lg"
            variant="outline"
            borderColor="rgba(239, 68, 68, 0.4)"
            color="#fca5a5"
            _hover={{ bg: 'rgba(239, 68, 68, 0.15)' }}
            onClick={onLogout}
          >
            <HStack gap={2}>
              <FiLogOut />
              <Text>Logout</Text>
            </HStack>
          </Button>
        </VStack>
      </Box>

      <Box ml={{ base: 0, md: '260px' }}>
        <Flex
          position="sticky"
          top={0}
          zIndex={20}
          align="center"
          justify="space-between"
          gap={4}
          px={{ base: 4, md: 6 }}
          py={4}
          bg={DASHBOARD_THEME.cardBg}
          borderBottom="1px solid"
          borderColor="gray.200"
          boxShadow="0 1px 3px rgba(15,23,42,0.06)"
        >
          <HStack gap={3} flex={1} minW={0}>
            <Button
              display={{ base: 'flex', md: 'none' }}
              variant="ghost"
              size="sm"
              onClick={onSidebarOpen}
              aria-label="Open menu"
            >
              <FiMenu />
            </Button>
            <Box minW={0}>
              <Heading size="md" color={DASHBOARD_THEME.text} fontFamily="var(--font-display)">
                {sectionMeta?.title ?? 'Dashboard'}
              </Heading>
              <Text fontSize="sm" color={DASHBOARD_THEME.textMuted} lineClamp={1}>
                {sectionMeta?.subtitle}
              </Text>
            </Box>
          </HStack>
        </Flex>

        <Box bg={DASHBOARD_THEME.contentBg} minH="calc(100dvh - 73px)" px={{ base: 4, md: 6 }} py={6}>
          <Box
            className="light-surface"
            bg={DASHBOARD_THEME.cardBg}
            borderRadius="2xl"
            p={{ base: 4, md: 6, lg: 8 }}
            boxShadow="0 4px 24px rgba(15, 23, 42, 0.06)"
            border="1px solid"
            borderColor="gray.100"
            minH={{ base: 'auto', md: 'calc(100dvh - 140px)' }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardShell;
