import React, { useState, useCallback } from 'react';
import {
  Box,
  VStack,
  HStack,
  Button,
  Heading,
  Text,
  Icon,
  Grid,
  Input,
} from '@chakra-ui/react';
import UploadSection from '../components/UploadSection';
import UploadedSection, { type ResearchDocument } from '../components/UploadedSection';
import DashboardShell, { type DashboardSection } from '../components/dashboard/DashboardShell';
import HistoryCard from '../components/dashboard/HistoryCard';
import SectionToolbar from '../components/dashboard/SectionToolbar';
import EmptyState from '../components/dashboard/EmptyState';
import {
  FiHome,
  FiCheckCircle,
  FiUpload,
  FiBarChart2,
  FiBook,
  FiUsers,
  FiSettings,
  FiLock,
  FiMail,
  FiX,
  FiClock,
  FiMessageSquare,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { DASHBOARD_THEME } from '../data/dashboardTheme';
import {
  type FeedbackItem,
  loadFeedbackHistory,
  clearAllFeedbackHistory,
} from '../utils/feedbackStorage';

interface ApprovalRequest {
  id: string;
  name: string;
  email: string;
  documentTitle: string;
  reason: string;
  date: string;
  status: 'pending' | 'processing' | 'approved' | 'rejected';
  fileUrl?: string;
  fileName?: string;
}

type Section = DashboardSection;

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<Section>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);

  const [adminEmail, setAdminEmail] = useState(localStorage.getItem('adminEmail') || '');
  const [adminToken] = useState(localStorage.getItem('adminToken') || '');
  
  // Change Password Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Change Email Form
  const [newEmail, setNewEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);

  const [approvalRequests, setApprovalRequests] = useState<ApprovalRequest[]>([]);
  const [processingRequests, setProcessingRequests] = useState<ApprovalRequest[]>([]);
  const [requestHistory, setRequestHistory] = useState<ApprovalRequest[]>([]);
  const [requestProcessing, setRequestProcessing] = useState<Record<string, 'approving' | 'rejecting'>>({}); 
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackItem[]>([]);
  const [researchDocuments, setResearchDocuments] = useState<ResearchDocument[]>([]);

  const allApprovalRequests = [...approvalRequests, ...requestHistory];
  const pendingCount = allApprovalRequests.filter((r) => r.status === 'pending').length;
  const approvedCount = allApprovalRequests.filter((r) => r.status === 'approved').length;
  const rejectedCount = allApprovalRequests.filter((r) => r.status === 'rejected').length;

  const loadData = async () => {
    try {
      const [docs, approvals] = await Promise.all([
        api.getDocuments(),
        api.getApprovals(),
      ]);

      setResearchDocuments(
        docs.map((doc: any) => ({
          ...doc,
          id: doc._id,
          datePublished: new Date(doc.datePublished).toISOString().split('T')[0],
        }))
      );

      const mapped = approvals.map((r: any) => ({
        ...r,
        id: r._id,
        date: new Date(r.createdAt).toISOString().split('T')[0],
        fileUrl: r.fileUrl, 
        fileName: r.fileName,
      }));

      const pending = mapped.filter((r: any) => r.status === 'pending');
      const processing = mapped.filter((r: any) => r.status === 'processing');
      const history = mapped.filter((r: any) => r.status === 'approved' || r.status === 'rejected');

      setApprovalRequests(pending);
      setProcessingRequests(processing);
      setRequestHistory(history);
    } catch (err) {
      console.error('Failed to load data', err);
      alert('Failed to load data from server. Check the backend connection.');
    }
  };

  const refreshFeedbackHistory = () => {
    setFeedbackHistory(loadFeedbackHistory());
  };

  React.useEffect(() => {
    document.body.classList.add('dashboard-page');
    return () => document.body.classList.remove('dashboard-page');
  }, []);

  React.useEffect(() => {
    loadData();
    refreshFeedbackHistory();
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'feedbackHistory') {
        refreshFeedbackHistory();
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Auto-refresh data when Request Status section is active to update processing requests
  React.useEffect(() => {
    if (activeSection !== 'processingStatus') return;

    const interval = setInterval(() => {
      loadData();
    }, 2000); // Refresh every 2 seconds while viewing processing status

    return () => clearInterval(interval);
  }, [activeSection]);

  const handleAddDocument = useCallback((doc: ResearchDocument) => {
    setResearchDocuments((prev) => [...prev, doc]);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    navigate('/login');
  };

  const handleChangePassword = async () => {
    setPasswordError('');
    
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('All fields are required');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }

    setPasswordLoading(true);
    try {
      await api.changeAdminPassword(adminToken, currentPassword, newPassword);
      alert('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      // onPasswordClose();
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleChangeEmail = async () => {
    setEmailError('');
    
    if (!newEmail) {
      setEmailError('New email is required');
      return;
    }

    if (!newEmail.includes('@')) {
      setEmailError('Invalid email format');
      return;
    }

    setEmailLoading(true);
    try {
      const result = await api.changeAdminEmail(adminToken, newEmail);
      localStorage.setItem('adminEmail', result.admin.email);
      setAdminEmail(result.admin.email);
      alert('Email changed successfully');
      setNewEmail('');
      //onEmailClose();
    } catch (err) {
      setEmailError(err instanceof Error ? err.message : 'Failed to change email');
    } finally {
      setEmailLoading(false);
    }
  };

  const handleApprove = useCallback(
    async (id: string) => {
      const request = approvalRequests.find((req) => req.id === id);
      if (!request) return;

      setRequestProcessing((prev) => ({ ...prev, [id]: 'approving' }));

      try {
        const updated = await api.updateApprovalStatus(id, 'approved');
        setApprovalRequests((prev) => prev.filter((req) => req.id !== id));
        setRequestHistory((prev) => [
          ...prev,
          {
            ...updated,
            id: updated._id,
            date: new Date(updated.createdAt).toISOString().split('T')[0],
          },
        ]);

        alert(`Request approved: ${request.name}'s request for "${request.documentTitle}" has been approved.`);
      } catch (error) {
        console.error('Failed to approve request', error);
        alert('Failed to approve request. Please try again.');
      } finally {
        setRequestProcessing((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    },
    [approvalRequests]
  );

  const handleReject = useCallback(
    async (id: string) => {
      const request = approvalRequests.find((req) => req.id === id);
      if (!request) return;

      setRequestProcessing((prev) => ({ ...prev, [id]: 'rejecting' }));

      try {
        const updated = await api.updateApprovalStatus(id, 'rejected');
        setApprovalRequests((prev) => prev.filter((req) => req.id !== id));
        setRequestHistory((prev) => [
          ...prev,
          {
            ...updated,
            id: updated._id,
            date: new Date(updated.createdAt).toISOString().split('T')[0],
          },
        ]);

        alert(`Request rejected: ${request.name}'s request for "${request.documentTitle}" has been rejected.`);
      } catch (error) {
        console.error('Failed to reject request', error);
        alert('Failed to reject request. Please try again.');
      } finally {
        setRequestProcessing((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    },
    [approvalRequests]
  );


  // const handleSearchChange = useCallback(
  //   (e: React.ChangeEvent<HTMLInputElement>) => {
  //     setSearchTerm(e.target.value);
  //   },
  //   []
  // );


  const statCard = (
    label: string,
    value: number,
    icon: React.ElementType,
    accent: string
  ) => (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.100"
      borderTop="3px solid"
      borderTopColor={accent}
      borderRadius="xl"
      p={5}
      boxShadow="0 2px 12px rgba(15,23,42,0.04)"
      transition="all 0.25s"
      _hover={{ transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(15,23,42,0.08)' }}
    >
      <HStack justify="space-between" align="start">
        <VStack gap={1} align="start">
          <Text fontSize="sm" color={DASHBOARD_THEME.textMuted} fontWeight="500">
            {label}
          </Text>
          <Heading size="2xl" color={DASHBOARD_THEME.text}>
            {value}
          </Heading>
        </VStack>
        <Icon as={icon} boxSize={6} color={accent} opacity={0.85} />
      </HStack>
    </Box>
  );

  const OverviewSection = () => (
    <VStack gap={6} align="stretch">
      <Box
        p={{ base: 5, md: 6 }}
        borderRadius="xl"
        css={{
          background: `linear-gradient(135deg, ${DASHBOARD_THEME.primary}18, ${DASHBOARD_THEME.accent}12)`,
          border: `1px solid ${DASHBOARD_THEME.primary}33`,
        }}
      >
        <Heading size="lg" color={DASHBOARD_THEME.text} mb={1} fontFamily="var(--font-display)">
          Welcome back
        </Heading>
        <Text color={DASHBOARD_THEME.textMuted}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </Text>
      </Box>

      <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} gap={4}>
        {statCard('Pending approvals', pendingCount, FiCheckCircle, DASHBOARD_THEME.warning)}
        {statCard('Total documents', researchDocuments.length, FiBook, DASHBOARD_THEME.primary)}
        {statCard('Approved', approvedCount, FiUsers, DASHBOARD_THEME.success)}
        {statCard('Rejected', rejectedCount, FiX, DASHBOARD_THEME.danger)}
      </Grid>

      <Box border="1px solid" borderColor="gray.100" borderRadius="xl" p={6} bg="gray.50">
        <HStack justify="space-between" mb={4}>
          <Heading size="md" color={DASHBOARD_THEME.text}>
            Recent documents
          </Heading>
          <Icon as={FiBarChart2} color={DASHBOARD_THEME.primary} />
        </HStack>
        {researchDocuments.length > 0 ? (
          <VStack gap={4} align="stretch">
            {researchDocuments.slice(-5).reverse().map((doc) => (
              <HistoryCard
                key={doc.id}
                title={doc.title}
                subtitle={doc.authors}
                badge={doc.status || 'Pending'}
                tone={
                  doc.status?.toLowerCase() === 'approved'
                    ? 'success'
                    : doc.status?.toLowerCase() === 'rejected'
                      ? 'danger'
                      : 'info'
                }
                timestamp={doc.datePublished}
                icon={FiBook}
                fields={[{ label: 'Proponent', value: doc.proponent }]}
              />
            ))}
          </VStack>
        ) : (
          <Text color={DASHBOARD_THEME.textMuted} textAlign="center" py={6}>
            No documents uploaded yet. Use Upload to add your first manuscript.
          </Text>
        )}
      </Box>
    </VStack>
  );

  const AccountSection = () => (
    <VStack gap={6} align="stretch">
      {[
        {
          icon: FiMail,
          label: 'Email address',
          value: adminEmail,
          action: 'Change email',
          onClick: () => setIsEmailOpen(true),
        },
        {
          icon: FiLock,
          label: 'Password',
          value: '••••••••',
          action: 'Change password',
          onClick: () => setIsPasswordOpen(true),
        },
      ].map((row) => (
        <Box
          key={row.label}
          p={6}
          borderRadius="xl"
          border="1px solid"
          borderColor="gray.100"
          bg="gray.50"
        >
          <HStack justify="space-between" align={{ base: 'start', sm: 'center' }} flexWrap="wrap" gap={4}>
            <HStack gap={4} align="start">
              <Box
                w="48px"
                h="48px"
                borderRadius="lg"
                bg={`${DASHBOARD_THEME.primary}18`}
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={row.icon} color={DASHBOARD_THEME.primary} boxSize={5} />
              </Box>
              <VStack gap={0} align="start">
                <Text fontSize="sm" color={DASHBOARD_THEME.textMuted} fontWeight="500">
                  {row.label}
                </Text>
                <Text fontSize="md" color={DASHBOARD_THEME.text} fontWeight="600">
                  {row.value}
                </Text>
              </VStack>
            </HStack>
            <Button
              borderRadius="lg"
              bg={DASHBOARD_THEME.primary}
              color="white"
              _hover={{ bg: DASHBOARD_THEME.accent }}
              onClick={row.onClick}
            >
              {row.action}
            </Button>
          </HStack>
        </Box>
      ))}
    </VStack>
  );

  const ApprovalsSection = () => (
    <VStack gap={5} align="stretch">
      <SectionToolbar
        countLabel={`${approvalRequests.length} pending request${approvalRequests.length === 1 ? '' : 's'}`}
        onRefresh={loadData}
      />

      {approvalRequests.length > 0 ? (
        <VStack gap={5} align="stretch">
          {approvalRequests.map((request) => {
            const isApproving = requestProcessing[request.id] === 'approving';
            const isRejecting = requestProcessing[request.id] === 'rejecting';

            return (
              <HistoryCard
                key={request.id}
                title={request.name}
                subtitle={request.email}
                badge="Pending"
                tone="warning"
                icon={FiUsers}
                fields={[{ label: 'Document', value: request.documentTitle }]}
                body={request.reason}
                bodyLabel="Reason for request"
                footer={
                  <HStack gap={3} flexWrap="wrap" pt={2}>
                    <Button
                      size="sm"
                      borderRadius="lg"
                      bg={DASHBOARD_THEME.success}
                      color="white"
                      fontWeight="700"
                      px={5}
                      _hover={{ opacity: 0.92, transform: 'translateY(-1px)' }}
                      onClick={() => handleApprove(request.id)}
                      loading={isApproving}
                      disabled={isRejecting || isApproving}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      borderRadius="lg"
                      variant="outline"
                      borderColor={DASHBOARD_THEME.danger}
                      color={DASHBOARD_THEME.danger}
                      fontWeight="700"
                      px={5}
                      bg="white"
                      _hover={{ bg: `${DASHBOARD_THEME.danger}10` }}
                      onClick={() => handleReject(request.id)}
                      loading={isRejecting}
                      disabled={isApproving || isRejecting}
                    >
                      Reject
                    </Button>
                  </HStack>
                }
              />
            );
          })}
        </VStack>
      ) : (
        <EmptyState icon={FiCheckCircle} message="No pending download requests. New requests will appear here." />
      )}
    </VStack>
  );

  const ApprovalHistorySection = () => (
    <VStack gap={5} align="stretch">
      <SectionToolbar
        countLabel={`${requestHistory.length} processed request${requestHistory.length === 1 ? '' : 's'}`}
        onRefresh={loadData}
      />

      {requestHistory.length > 0 ? (
        <VStack gap={5} align="stretch">
          {[...requestHistory].reverse().map((history) => (
            <HistoryCard
              key={history.id}
              title={history.name}
              subtitle={history.email}
              badge={history.status.charAt(0).toUpperCase() + history.status.slice(1)}
              tone={history.status === 'approved' ? 'success' : 'danger'}
              timestamp={history.date}
              icon={FiClock}
              fields={[{ label: 'Document', value: history.documentTitle }]}
              body={history.reason}
              bodyLabel="Reason for request"
            />
          ))}
        </VStack>
      ) : (
        <EmptyState icon={FiClock} message="No processed approval requests yet. Approved or rejected items will show here." />
      )}
    </VStack>
  );

  const RequestProcessingStatusSection = () => {
    return (
      <VStack gap={5} align="stretch">
        <SectionToolbar
          countLabel={`${processingRequests.length} processing`}
          onRefresh={loadData}
        />

        {processingRequests.length > 0 ? (
          <Box p={5} borderRadius="lg" bg={`${DASHBOARD_THEME.warning}12`} border="1px solid" borderColor={DASHBOARD_THEME.warning}>
            <Heading size="sm" color={DASHBOARD_THEME.text} mb={4}>
              Currently Processing
            </Heading>
            <VStack gap={3} align="stretch">
              {processingRequests.map((request) => (
                <HistoryCard
                  key={request.id}
                  title={request.name}
                  subtitle={request.email}
                  badge="Processing"
                  tone="warning"
                  icon={FiClock}
                  fields={[{ label: 'Document', value: request.documentTitle }]}
                  body={`Submitted: ${request.date}`}
                  bodyLabel="Date"
                />
              ))}
            </VStack>
          </Box>
        ) : (
          <EmptyState icon={FiClock} message="No requests being processed. Your approval and rejection actions will appear here." />
        )}
      </VStack>
    );
  };

  const FeedbackHistorySection = () => {
    const sortedFeedback = [...feedbackHistory].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const handleClearAll = () => {
      if (!window.confirm('Clear all feedback history? This cannot be undone.')) return;
      clearAllFeedbackHistory();
      setFeedbackHistory([]);
    };

    return (
      <VStack gap={5} align="stretch">
        <SectionToolbar
          countLabel={`${feedbackHistory.length} submission${feedbackHistory.length === 1 ? '' : 's'}`}
          onRefresh={refreshFeedbackHistory}
          secondaryAction={
            feedbackHistory.length > 0
              ? { label: 'Clear all', onClick: handleClearAll, variant: 'danger' }
              : undefined
          }
        />

        {sortedFeedback.length > 0 ? (
          <VStack gap={5} align="stretch">
            {sortedFeedback.map((item) => (
              <HistoryCard
                key={item.id}
                title={item.name}
                subtitle={item.email}
                badge="Feedback"
                tone="info"
                icon={FiMessageSquare}
                timestamp={new Date(item.createdAt).toLocaleString()}
                body={item.message}
                bodyLabel="Message"
              />
            ))}
          </VStack>
        ) : (
          <EmptyState
            icon={FiMessageSquare}
            message="No feedback submitted yet. Entries appear here when visitors use the feedback form on the public site."
          />
        )}
      </VStack>
    );
  };

  const navItems = [
    { id: 'overview' as Section, label: 'Overview', icon: FiHome },
    { id: 'approvals' as Section, label: 'Approvals', icon: FiCheckCircle, badge: pendingCount },
    { id: 'processingStatus' as Section, label: 'Request Status', icon: FiClock },
    { id: 'approvalHistory' as Section, label: 'Approval history', icon: FiClock },
    { id: 'feedbackHistory' as Section, label: 'Feedback history', icon: FiMessageSquare },
    { id: 'upload' as Section, label: 'Upload', icon: FiUpload },
    { id: 'uploaded' as Section, label: 'Documents', icon: FiBook },
    { id: 'account' as Section, label: 'Account', icon: FiSettings },
  ];

  return (
    <DashboardShell
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      navItems={navItems}
      adminEmail={adminEmail}
      sidebarOpen={sidebarOpen}
      onSidebarOpen={() => setSidebarOpen(true)}
      onSidebarClose={() => setSidebarOpen(false)}
      onLogout={handleLogout}
    >
      {activeSection === 'overview' && <OverviewSection />}
      {activeSection === 'approvals' && <ApprovalsSection />}
      {activeSection === 'processingStatus' && <RequestProcessingStatusSection />}
      {activeSection === 'approvalHistory' && <ApprovalHistorySection />}
      {activeSection === 'feedbackHistory' && <FeedbackHistorySection />}
      {activeSection === 'upload' && <UploadSection onUpload={handleAddDocument} />}
      {activeSection === 'uploaded' && (
        <UploadedSection
          searchTerm={searchTerm}
          handleSearchChange={(e) => setSearchTerm(e.target.value)}
          researchDocuments={researchDocuments}
        />
      )}
      {activeSection === 'account' && <AccountSection />}

      {isPasswordOpen && (
        <Box
          className="modal-backdrop"
          position="fixed"
          inset={0}
          bg="rgba(0,0,0,0.5)"
          zIndex={999}
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={4}
          onClick={() => setIsPasswordOpen(false)}
        >
          <Box
            className="light-surface"
            bg="white"
            borderRadius="2xl"
            p={6}
            maxW="md"
            w="100%"
            boxShadow="2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <HStack justify="space-between" mb={4}>
              <Heading size="md" color={DASHBOARD_THEME.text}>
                Change password
              </Heading>
              <Button size="sm" variant="ghost" onClick={() => setIsPasswordOpen(false)}>
                ✕
              </Button>
            </HStack>
            <VStack gap={4} align="stretch" mb={6}>
              {[
                { ph: 'Current password', val: currentPassword, set: setCurrentPassword },
                { ph: 'New password', val: newPassword, set: setNewPassword },
                { ph: 'Confirm new password', val: confirmPassword, set: setConfirmPassword },
              ].map((f) => (
                <Input
                  key={f.ph}
                  type="password"
                  placeholder={f.ph}
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="light-surface"
                  color="gray.900"
                  bg="white"
                  borderColor="gray.200"
                  borderRadius="lg"
                  minH="44px"
                  _placeholder={{ color: 'gray.400' }}
                />
              ))}
              {passwordError && (
                <Text color={DASHBOARD_THEME.danger} fontSize="sm">
                  {passwordError}
                </Text>
              )}
            </VStack>
            <HStack gap={3} justify="flex-end">
              <Button variant="ghost" borderRadius="lg" onClick={() => setIsPasswordOpen(false)}>
                Cancel
              </Button>
              <Button
                borderRadius="lg"
                bg={DASHBOARD_THEME.primary}
                color="white"
                loading={passwordLoading}
                onClick={handleChangePassword}
              >
                Save password
              </Button>
            </HStack>
          </Box>
        </Box>
      )}

      {isEmailOpen && (
        <Box
          position="fixed"
          inset={0}
          bg="rgba(0,0,0,0.5)"
          zIndex={999}
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={4}
          onClick={() => setIsEmailOpen(false)}
        >
          <Box
            className="light-surface"
            bg="white"
            borderRadius="2xl"
            p={6}
            maxW="md"
            w="100%"
            boxShadow="2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <HStack justify="space-between" mb={4}>
              <Heading size="md" color={DASHBOARD_THEME.text}>
                Change email
              </Heading>
              <Button size="sm" variant="ghost" onClick={() => setIsEmailOpen(false)}>
                ✕
              </Button>
            </HStack>
            <VStack gap={4} align="stretch" mb={6}>
              <Box>
                <Text fontSize="sm" color={DASHBOARD_THEME.textMuted} mb={2}>
                  Current email
                </Text>
                <Input
                  value={adminEmail}
                  readOnly
                  className="light-surface"
                  color="gray.500"
                  bg="gray.50"
                  borderRadius="lg"
                />
              </Box>
              <Input
                type="email"
                placeholder="New email address"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="light-surface"
                color="gray.900"
                bg="white"
                borderColor="gray.200"
                borderRadius="lg"
                minH="44px"
                _placeholder={{ color: 'gray.400' }}
              />
              {emailError && (
                <Text color={DASHBOARD_THEME.danger} fontSize="sm">
                  {emailError}
                </Text>
              )}
            </VStack>
            <HStack gap={3} justify="flex-end">
              <Button variant="ghost" borderRadius="lg" onClick={() => setIsEmailOpen(false)}>
                Cancel
              </Button>
              <Button
                borderRadius="lg"
                bg={DASHBOARD_THEME.primary}
                color="white"
                loading={emailLoading}
                onClick={handleChangeEmail}
              >
                Save email
              </Button>
            </HStack>
          </Box>
        </Box>
      )}
    </DashboardShell>
  );
};

export default AdminDashboard;
