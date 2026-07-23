import { Alert, Box, Container, Paper, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import StlUploadForm from '../components/StlUploadForm';

export default function PublicStlUploadPage() {
  const [success, setSuccess] = useState(null);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        {success ? (
          <Paper sx={{ p: 4 }}>
            <Stack spacing={2}>
              <Alert severity="success">Upload received successfully</Alert>
              <Typography variant="h4">{success.upload_reference}</Typography>
              <Typography>Customer Name: {success.customer_name}</Typography>
              <Typography>CAD Number: {success.cad_number}</Typography>
              <Typography color="text.secondary">Our production team will review your files.</Typography>
            </Stack>
          </Paper>
        ) : (
          <StlUploadForm onSuccess={setSuccess} />
        )}
      </Container>
    </Box>
  );
}
