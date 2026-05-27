import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, VStack, Heading, Text, Button, Spinner, Link } from '@chakra-ui/react';
import { api } from '../api/client';

const DocumentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [document, setDocument] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      setLoading(true);
      try {
        const doc = await api.getDocument(id);
        setDocument(doc);
      } catch (err) {
        console.error('Failed to load document details', err);
        setError('Unable to load document details.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return (
      <Box p={8} textAlign="center">
        <Spinner size="lg" />
        <Text mt={4} color="white">
          Loading document details...
        </Text>
      </Box>
    );
  }

  if (error || !document) {
    return (
      <Box p={8} textAlign="center">
        <Text color="white" mb={4}>
          {error ?? 'Document not found.'}
        </Text>
        <Button onClick={() => navigate(-1)}>Back</Button>
      </Box>
    );
  }

  return (
    <Box p={8} maxW="800px" mx="auto">
      <VStack align="start" gap={6}>
        <Button onClick={() => navigate(-1)} size="sm">
          Back
        </Button>
        <Heading size="xl" color="white">
          {document.title}
        </Heading>
        <Text color="rgba(255,255,255,0.7)">
          <strong>Authors:</strong> {document.authors}
        </Text>
        <Text color="rgba(255,255,255,0.7)">
          <strong>Published:</strong>{' '}
          {new Date(document.datePublished).toLocaleDateString()}
        </Text>
        <Text color="rgba(255,255,255,0.7)">
          <strong>Proponent:</strong> {document.proponent}
        </Text>
        {document.category && (
          <Text color="rgba(255,255,255,0.7)">
            <strong>Category:</strong> {document.category}
          </Text>
        )}
        {document.description && (
          <Box pt={4}>
            <Heading size="md" color="white">
              Description
            </Heading>
            <Text color="rgba(255,255,255,0.75)">{document.description}</Text>
          </Box>
        )}

        {document.fileUrl && (
          <Box pt={4}>
            <Heading size="md" color="white">
              Attached File
            </Heading>
            <Link href={document.fileUrl} target="_blank" rel="noopener noreferrer" fontSize="sm" color="purple.200">
              Download {document.fileName ?? 'Document'}
            </Link>
          </Box>
        )}

        <Text color="rgba(255,255,255,0.7)">
          <strong>Status:</strong> {document.status}
        </Text>
      </VStack>
    </Box>
  );
};

export default DocumentDetails;
