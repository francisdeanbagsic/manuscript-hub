import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Button,
  Heading,
  Text,
  Input,
  Badge,
  Icon
} from '@chakra-ui/react';
import { FiEdit, FiSave, FiX, FiBook, FiFileText, FiDownload } from 'react-icons/fi';
import SearchInput from './SearchInput';
import HistoryCard from './dashboard/HistoryCard';
import SectionToolbar from './dashboard/SectionToolbar';
import EmptyState from './dashboard/EmptyState';
import { DASHBOARD_THEME } from '../data/dashboardTheme';
import type { HistoryCardTone } from '../data/dashboardTheme';
import { api } from '../api/client';

export interface ResearchDocument {
  id: string;
  title: string;
  authors: string;
  datePublished: string;
  proponent: string;
  status: string;
  fileUrl?: string;
  fileName?: string;
}

interface UploadedSectionProps {
  searchTerm: string;
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  researchDocuments: ResearchDocument[];
}

const fieldInputProps = {
  className: 'light-surface' as const,
  color: 'gray.900',
  bg: 'white',
  border: '1px solid',
  borderColor: 'gray.200',
  borderRadius: 'lg',
  minH: '48px',
  fontSize: { base: '16px', md: 'md' },
  _placeholder: { color: 'gray.400' },
  _focus: {
    borderColor: DASHBOARD_THEME.primary,
    boxShadow: `0 0 0 3px ${DASHBOARD_THEME.primary}22`,
  },
};

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Box p={4} bg="gray.50" borderRadius="xl" border="1px solid" borderColor="gray.100">
      <Text
        fontSize="xs"
        fontWeight="700"
        color={DASHBOARD_THEME.textMuted}
        textTransform="uppercase"
        letterSpacing="0.06em"
        mb={1}
      >
        {label}
      </Text>
      <Text fontSize="sm" fontWeight="600" color={DASHBOARD_THEME.text} lineHeight="1.6">
        {value || '—'}
      </Text>
    </Box>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Box>
      <Text fontSize="sm" fontWeight="600" color={DASHBOARD_THEME.text} mb={2}>
        {label}
      </Text>
      {children}
    </Box>
  );
}

const UploadedSection: React.FC<UploadedSectionProps> = ({
  searchTerm,
  handleSearchChange,
  researchDocuments,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<ResearchDocument | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedDoc, setEditedDoc] = useState<ResearchDocument | null>(null);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleView = (doc: ResearchDocument) => {
    setSelectedDoc(doc);
    setEditedDoc({ ...doc });
    setIsEditing(false);
    setNewFile(null);
    setIsOpen(true);
  };

  const handleEdit = (doc: ResearchDocument) => {
    setSelectedDoc(doc);
    setEditedDoc({ ...doc });
    setIsEditing(true);
    setNewFile(null);
    setIsOpen(true);
  };

  const handleDelete = async (doc: ResearchDocument) => {
    const confirmed = window.confirm(`Delete "${doc.title}"? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await api.deleteDocument(doc.id);
      window.alert(`"${doc.title}" has been deleted successfully.`);
      window.location.reload();
    } catch {
      window.alert('Unable to delete the document. Please try again.');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsEditing(false);
    setNewFile(null);
  };

  const filteredDocuments = useMemo(
    () =>
      researchDocuments.filter(
        (doc) =>
          doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.proponent.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [researchDocuments, searchTerm]
  );

  const documentTone = (status: string): HistoryCardTone => {
    const normalized = status?.toLowerCase() ?? '';
    if (normalized === 'approved') return 'success';
    if (normalized === 'rejected') return 'danger';
    if (normalized === 'pending') return 'warning';
    return 'info';
  };

  const handleSave = async () => {
    if (!editedDoc || !selectedDoc) return;

    setSaving(true);
    try {
      if (newFile) {
        const formData = new FormData();
        formData.append('title', editedDoc.title);
        formData.append('authors', editedDoc.authors);
        formData.append('datePublished', editedDoc.datePublished);
        formData.append('proponent', editedDoc.proponent);
        formData.append('status', editedDoc.status);
        formData.append('file', newFile);
        await api.updateDocumentWithFile(selectedDoc.id, formData);
      } else {
        await api.updateDocument(selectedDoc.id, {
          title: editedDoc.title,
          authors: editedDoc.authors,
          datePublished: editedDoc.datePublished,
          proponent: editedDoc.proponent,
          status: editedDoc.status,
        });
      }
      window.location.reload();
    } catch {
      alert('Failed to update document');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: keyof ResearchDocument, value: string) => {
    if (!editedDoc) return;
    setEditedDoc({ ...editedDoc, [field]: value });
  };

  return (
    <VStack gap={5} align="stretch">
      <SearchInput
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Search by title, authors, or proponent..."
        onClear={() => {
          const event = { target: { value: '' } } as React.ChangeEvent<HTMLInputElement>;
          handleSearchChange(event);
        }}
      />

      <SectionToolbar
        countLabel={
          searchTerm.trim()
            ? `${filteredDocuments.length} of ${researchDocuments.length} document${researchDocuments.length === 1 ? '' : 's'}`
            : `${researchDocuments.length} document${researchDocuments.length === 1 ? '' : 's'}`
        }
        onRefresh={() => window.location.reload()}
        refreshLabel="Refresh library"
      />

      {filteredDocuments.length > 0 ? (
        <VStack gap={5} align="stretch">
          {filteredDocuments.map((doc) => (
            <HistoryCard
              key={doc.id}
              title={doc.title}
              subtitle={doc.authors}
              badge={doc.status || 'Pending'}
              tone={documentTone(doc.status)}
              timestamp={doc.datePublished}
              icon={FiBook}
              fields={[
                { label: 'Authors', value: doc.authors },
                { label: 'Proponent', value: doc.proponent },
              ]}
              footer={
                <HStack gap={3} flexWrap="wrap" pt={2}>
                  <Button
                    size="sm"
                    borderRadius="lg"
                    bg={DASHBOARD_THEME.primary}
                    color="white"
                    fontWeight="700"
                    px={5}
                    _hover={{ bg: DASHBOARD_THEME.accent }}
                    onClick={() => handleView(doc)}
                  >
                    View
                  </Button>
                  <Button
                    size="sm"
                    borderRadius="lg"
                    bg="#0284c7"
                    color="white"
                    fontWeight="700"
                    px={5}
                    _hover={{ bg: '#0369a1' }}
                    onClick={() => handleEdit(doc)}
                  >
                    Edit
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
                    onClick={() => handleDelete(doc)}
                  >
                    Delete
                  </Button>
                </HStack>
              }
            />
          ))}
        </VStack>
      ) : researchDocuments.length > 0 ? (
        <EmptyState
          icon={FiBook}
          message="No documents match your search. Try a different title, author, or proponent."
        />
      ) : (
        <EmptyState
          icon={FiBook}
          message="No uploaded documents yet. Use Upload to add your first research manuscript."
        />
      )}

      {isOpen && selectedDoc && editedDoc && (
        <Box
          className="modal-backdrop"
          position="fixed"
          inset={0}
          zIndex={1100}
          bg="rgba(15, 23, 42, 0.55)"
          display="flex"
          alignItems={{ base: 'flex-end', sm: 'center' }}
          justifyContent="center"
          p={{ base: 0, sm: 4 }}
          onClick={handleClose}
          css={{ backdropFilter: 'blur(4px)' }}
        >
          <Box
            className="light-surface custom-scrollbar"
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-modal-title"
            bg="white"
            color="gray.900"
            borderRadius={{ base: '2xl 2xl 0 0', sm: '2xl' }}
            w="100%"
            maxW="640px"
            maxH={{ base: '92dvh', sm: 'calc(100dvh - 48px)' }}
            overflowY="auto"
            boxShadow="0 24px 64px rgba(15, 23, 42, 0.2)"
            border="1px solid"
            borderColor="gray.200"
            onClick={(e) => e.stopPropagation()}
          >
            <Box h="4px" bg={DASHBOARD_THEME.primary} borderTopRadius={{ base: '2xl', sm: '2xl' }} />

            <Box p={{ base: 5, md: 6 }}>
              <VStack gap={5} align="stretch">
                <HStack justify="space-between" align="flex-start" gap={3}>
                  <VStack align="start" gap={2} flex={1} minW={0}>
                    <Badge
                      px={3}
                      py={1}
                      borderRadius="full"
                      fontSize="xs"
                      fontWeight="700"
                      bg={`${DASHBOARD_THEME.primary}18`}
                      color={DASHBOARD_THEME.primary}
                    >
                      {isEditing ? 'Edit mode' : 'Document details'}
                    </Badge>
                    <Heading
                      id="document-modal-title"
                      size="md"
                      color={DASHBOARD_THEME.text}
                      lineClamp={2}
                    >
                      {isEditing ? 'Edit document' : selectedDoc.title}
                    </Heading>
                    {!isEditing && (
                      <Text fontSize="sm" color={DASHBOARD_THEME.textMuted}>
                        {selectedDoc.authors}
                      </Text>
                    )}
                  </VStack>
                  <Button
                    size="sm"
                    variant="ghost"
                    borderRadius="lg"
                    color={DASHBOARD_THEME.textMuted}
                    minW="40px"
                    aria-label="Close"
                    onClick={handleClose}
                  >
                    <FiX size={20} />
                  </Button>
                </HStack>

                {isEditing ? (
                  <VStack gap={4} align="stretch">
                    <FormField label="Title">
                      <Input
                        value={editedDoc.title}
                        onChange={(e) => updateField('title', e.target.value)}
                        placeholder="Document title"
                        {...fieldInputProps}
                      />
                    </FormField>
                    <FormField label="Authors">
                      <Input
                        value={editedDoc.authors}
                        onChange={(e) => updateField('authors', e.target.value)}
                        placeholder="Author names"
                        {...fieldInputProps}
                      />
                    </FormField>
                    <FormField label="Date published">
                      <Input
                        type="date"
                        value={editedDoc.datePublished}
                        onChange={(e) => updateField('datePublished', e.target.value)}
                        {...fieldInputProps}
                      />
                    </FormField>
                    <FormField label="Proponent">
                      <Input
                        value={editedDoc.proponent}
                        onChange={(e) => updateField('proponent', e.target.value)}
                        placeholder="Proponent name"
                        {...fieldInputProps}
                      />
                    </FormField>
                    <FormField label="Status">
                      <Input
                        value={editedDoc.status}
                        onChange={(e) => updateField('status', e.target.value)}
                        placeholder="e.g. Approved, Pending"
                        {...fieldInputProps}
                      />
                    </FormField>

                    <Box
                      p={4}
                      borderRadius="xl"
                      border="1px dashed"
                      borderColor="gray.300"
                      bg="gray.50"
                    >
                      <Text fontSize="sm" fontWeight="600" color={DASHBOARD_THEME.text} mb={2}>
                        Replace file (optional)
                      </Text>
                      <Button
                        as="label"
                        size="sm"
                        borderRadius="lg"
                        variant="outline"
                        borderColor={DASHBOARD_THEME.primary}
                        color={DASHBOARD_THEME.primary}
                        bg="white"
                        fontWeight="600"
                        cursor="pointer"
                        _hover={{ bg: `${DASHBOARD_THEME.primary}10` }}
                      >
                        <HStack gap={2}>
                          <FiFileText />
                          <span>Choose file</span>
                        </HStack>
                        <input
                          hidden
                          type="file"
                          accept=".doc,.docx,.pdf"
                          onChange={(e) => setNewFile(e.target.files?.[0] || null)}
                        />
                      </Button>
                      {newFile && (
                        <Text fontSize="sm" color={DASHBOARD_THEME.textMuted} mt={2}>
                          Selected: {newFile.name}
                        </Text>
                      )}
                    </Box>
                  </VStack>
                ) : (
                  <VStack gap={3} align="stretch">
                    <DetailRow label="Title" value={selectedDoc.title} />
                    <DetailRow label="Authors" value={selectedDoc.authors} />
                    <DetailRow label="Date published" value={selectedDoc.datePublished} />
                    <DetailRow label="Proponent" value={selectedDoc.proponent} />
                    <DetailRow label="Status" value={selectedDoc.status || 'Pending'} />

                    {selectedDoc.fileUrl && (
                      <Box
                        p={4}
                        borderRadius="xl"
                        bg={`${DASHBOARD_THEME.primary}08`}
                        border="1px solid"
                        borderColor={`${DASHBOARD_THEME.primary}33`}
                      >
                        <Text fontSize="xs" fontWeight="700" color={DASHBOARD_THEME.textMuted} mb={2}>
                          ATTACHED FILE
                        </Text>
                        <a
                          href={selectedDoc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ textDecoration: 'none' }}
                        >
                          <Button
                            as="span"
                            size="sm"
                            borderRadius="lg"
                            bg={DASHBOARD_THEME.primary}
                            color="white"
                            fontWeight="700"
                            _hover={{ bg: DASHBOARD_THEME.accent }}
                          >
                            <HStack gap={2}>
                              <Icon as={FiDownload} />
                              <span>Download {selectedDoc.fileName || 'file'}</span>
                            </HStack>
                          </Button>
                        </a>
                      </Box>
                    )}
                  </VStack>
                )}

                <HStack
                  gap={3}
                  flexWrap="wrap"
                  justify="flex-end"
                  pt={2}
                  borderTop="1px solid"
                  borderColor="gray.100"
                >
                  {isEditing ? (
                    <>
                      <Button
                        variant="outline"
                        borderRadius="lg"
                        borderColor="gray.300"
                        color={DASHBOARD_THEME.text}
                        bg="white"
                        fontWeight="600"
                        onClick={() => {
                          setIsEditing(false);
                          setEditedDoc({ ...selectedDoc });
                          setNewFile(null);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        borderRadius="lg"
                        bg={DASHBOARD_THEME.success}
                        color="white"
                        fontWeight="700"
                        loading={saving}
                        onClick={handleSave}
                      >
                        <HStack gap={2}>
                          <FiSave />
                          <span>Save changes</span>
                        </HStack>
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        borderRadius="lg"
                        borderColor={DASHBOARD_THEME.danger}
                        color={DASHBOARD_THEME.danger}
                        bg="white"
                        fontWeight="600"
                        _hover={{ bg: `${DASHBOARD_THEME.danger}10` }}
                        onClick={() => handleDelete(selectedDoc)}
                      >
                        Delete
                      </Button>
                      <Button
                        borderRadius="lg"
                        bg={DASHBOARD_THEME.primary}
                        color="white"
                        fontWeight="700"
                        _hover={{ bg: DASHBOARD_THEME.accent }}
                        onClick={() => setIsEditing(true)}
                      >
                        <HStack gap={2}>
                          <FiEdit />
                          <span>Edit document</span>
                        </HStack>
                      </Button>
                    </>
                  )}
                </HStack>
              </VStack>
            </Box>
          </Box>
        </Box>
      )}
    </VStack>
  );
};

export default UploadedSection;
