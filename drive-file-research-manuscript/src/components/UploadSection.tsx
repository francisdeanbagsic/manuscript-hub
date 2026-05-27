import React, { useState, useCallback } from 'react';
import {
  VStack,
  Box,
  Input,
  Textarea,
  Button,
  Icon,
  Heading,
  Text,
  SimpleGrid,
  RadioCard,
  HStack
} from '@chakra-ui/react';
import { FiUpload } from 'react-icons/fi';
import { api } from '../api/client';
import { DASHBOARD_THEME } from '../data/dashboardTheme';''
const items = [
  { value: "Experimental", title: "Experimental", description: "Best for writing experimental research" },
  { value: "Descriptive", title: "Descriptive", description: "Best for describing phenomena" },
  { value: "Developmental", title: "Developmental", description: "Best for developmental research" },
]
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

interface UploadSectionProps {
  onUpload: (doc: ResearchDocument) => void;
}

const fieldStyles = {
  className: 'light-surface',
  bg: 'white',
  color: 'gray.900',
  border: '1px solid',
  borderColor: 'gray.200',
  borderRadius: 'lg',
  minH: '44px',
  fontSize: { base: '16px', md: 'md' },
  _placeholder: { color: 'gray.400' },
  _focus: {
    borderColor: DASHBOARD_THEME.primary,
    boxShadow: `0 0 0 3px rgba(99, 102, 241, 0.15)`,
  },
};

const UploadSection: React.FC<UploadSectionProps> = ({ onUpload }) => {
  const [formData, setFormData] = useState({
    title: '',
    authors: '',
    datePublished: '',
    proponent: '',
    category: '',
    description: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFormChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null);
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!formData.title || !formData.authors || !formData.datePublished || !formData.proponent || !formData.category) {
        alert('Please fill in all required fields.');
        return;
      }

      if (!file) {
        alert('Please attach a Word document (.doc or .docx).');
        return;
      }

      setUploading(true);

      try {
        const form = new FormData();
        form.append('title', formData.title);
        form.append('authors', formData.authors);
        form.append('datePublished', formData.datePublished);
        form.append('proponent', formData.proponent);
        form.append('category', formData.category);
        form.append('description', formData.description);
        form.append('file', file);

        const created = await api.createDocumentWithFile(form);
        const newDocument: ResearchDocument = {
          id: created._id,
          title: created.title,
          authors: created.authors,
          datePublished: new Date(created.datePublished).toISOString().split('T')[0],
          proponent: created.proponent,
          status: created.status || 'published',
          fileUrl: created.fileUrl,
          fileName: created.fileName,
        };

        onUpload(newDocument);
        setFormData({
          title: '',
          authors: '',
          datePublished: '',
          proponent: '',
          category: '',
          description: '',
        });
        setFile(null);
        alert(`"${newDocument.title}" uploaded successfully.`);
      } catch (error) {
        console.error('Upload failed', error);
        alert('Upload failed. Please try again.');
      } finally {
        setUploading(false);
      }
    },
    [formData, onUpload, file]
  );

  return (
    <VStack gap={6} align="stretch">
      <Box>
        <Heading size="md" color={DASHBOARD_THEME.text} mb={1}>
          New manuscript
        </Heading>
        <Text fontSize="sm" color={DASHBOARD_THEME.textMuted}>
          Required fields are marked with *. Upload Word documents only.
        </Text>
      </Box>

      <Box
        as="form"
        onSubmit={handleSubmit}
        p={{ base: 5, md: 6 }}
        borderRadius="xl"
        border="1px solid"
        borderColor="gray.100"
        bg="gray.50"
      >
        <VStack gap={4} align="stretch">
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            <Input
              name="title"
              value={formData.title}
              onChange={handleFormChange}
              placeholder="Document title *"
              required
              {...fieldStyles}
            />
            <Input
              name="authors"
              value={formData.authors}
              onChange={handleFormChange}
              placeholder="Authors *"
              required
              {...fieldStyles}
            />
            <Input
              name="datePublished"
              type="date"
              value={formData.datePublished}
              onChange={handleFormChange}
              required
              {...fieldStyles}
            />
            <Input
              name="proponent"
              value={formData.proponent}
              onChange={handleFormChange}
              placeholder="Proponent *"
              required
              {...fieldStyles}
            />
          <RadioCard.Root
            value={formData.category || null}
            onValueChange={({ value }) => setFormData((prev) => ({ ...prev, category: value ?? '' }))}
          >
            <RadioCard.Label>Select category</RadioCard.Label>
            <HStack align="stretch" gap={3} flexWrap="wrap">
              {items.map((item) => (
                <RadioCard.Item key={item.value} value={item.value}>
                  <RadioCard.ItemHiddenInput />
                  <RadioCard.ItemControl
                    p={4}
                    borderRadius="lg"
                    border="1px solid"
                    borderColor={formData.category === item.value ? DASHBOARD_THEME.primary : 'gray.200'}
                    bg="white"
                    cursor="pointer"
                  >
                    <RadioCard.ItemContent>
                      <RadioCard.ItemText color="black">{item.title}</RadioCard.ItemText>
                      <RadioCard.ItemDescription fontSize="sm" color="gray.500">
                        {item.description}
                      </RadioCard.ItemDescription>
                    </RadioCard.ItemContent>
                    <RadioCard.ItemIndicator />
                  </RadioCard.ItemControl>
                </RadioCard.Item>
              ))}
            </HStack>
          </RadioCard.Root>
            <Box>
              <Input
                type="file"
                accept=".doc,.docx"
                onChange={handleFileChange}
                {...fieldStyles}
                py={2}
              />
              {file && (
                <Text fontSize="xs" color="gray.500" mt={1}>
                  Selected: {file.name}
                </Text>
              )}
            </Box>
          </SimpleGrid>

          <Textarea
            {...fieldStyles}
            name="description"
            value={formData.description}
            onChange={handleFormChange}
            placeholder="Short description of the research"
            minH="100px"
          />

          <Button
            type="submit"
            alignSelf={{ base: 'stretch', md: 'flex-start' }}
            h="48px"
            px={8}
            borderRadius="lg"
            bg={`linear-gradient(135deg, ${DASHBOARD_THEME.primary}, ${DASHBOARD_THEME.accent})`}
            color="white"
            fontWeight="700"
            loading={uploading}
            _hover={{ opacity: 0.92, transform: 'translateY(-1px)' }}
          >
            <Icon as={FiUpload} mr={2} />
            Upload document
          </Button>
        </VStack>
      </Box>
    </VStack>
  );
};

export default UploadSection;
