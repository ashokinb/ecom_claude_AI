// src/pages/LoginPage.jsx
import React from 'react';
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Divider,
  Link
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';

// adjust these imports depending on your project structure
// example: if images are in src/assets, and this file is src/pages, use ../assets/...
import LoginIllustration from '../../assets/Login_girl_image.png';
import Logo from '../../assets/Logo.png';

export default function FashionAppLogin() {
  return (
    <Box sx={{ height: '100vh', overflow: 'hidden' }}>
      <Grid container sx={{ height: '95%' }}>
        {/* LEFT: form */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: 'flex',
            alignItems: 'center',       // vertical center
            justifyContent: 'center',
            px: { xs: 4, md: 30 },
            py: 0,
            backgroundColor: '#fff'
          }}
        >
          <Box sx={{ width: '100%', maxWidth: 460 }}>
            {/* Logo */}
            <Box sx={{ mb: 4 }}>
              <Box
                component="img"
                src={Logo}
                alt="logo"
                sx={{ height: 76 }}
              />
            </Box>

            <Typography variant="h3" sx={{ fontWeight: 400, mb: 1 }}>
              Login
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter your credential to access your account.
            </Typography>

            {/* Google login */}
            <Button
              variant="outlined"
              startIcon={<GoogleIcon />}
              fullWidth
              sx={{
                textTransform: 'none',
                borderRadius: 1,
                py: .25,      
                mb: 3
              }}
            >
              <Box component="span" sx={{ fontWeight: 500 }}>
                Login with Google
              </Box>
            </Button>

            {/* Divider with "Or" */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Divider sx={{ flex: 1 }} />
              <Typography sx={{ mx: 2, color: 'text.secondary', fontSize: 13 }}>
                Or
              </Typography>
              <Divider sx={{ flex: 1 }} />
            </Box>

            {/* Form */}
            <Box component="form" noValidate autoComplete="off">
              <Typography variant="body2" sx={{ mb: 1 }}>
                Email address
              </Typography>
              <TextField
                placeholder="email@domain.com"
                fullWidth
                variant="outlined"
                size="small"
                sx={{ mb: 4 }}
              />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2">Password</Typography>
                <Link href="#" underline="none" variant="body2">
                  Forgot Password?
                </Link>
              </Box>
              <TextField
                placeholder="Password"
                fullWidth
                variant="outlined"
                size="small"
                type="password"
                sx={{ mb: 3 }}
              />

              <Button
                variant="contained"
                fullWidth
                sx={{ py: 1.4, borderRadius: 1, textTransform: 'none' }}
              >
                Login
              </Button>

              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  Don&apos;t have an account?{' '}
                  <Link href="#" underline="none">
                    Register here.
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* RIGHT: illustration */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'relative',
            height: '100%',
            overflow: 'hidden',
            backgroundColor: '#fafafa'
          }}
        >
          <Box
            component="img"
            src={LoginIllustration}
            alt="login illustration"
            sx={{              
              right: 0,
              top: 0,
              height: '100%',
              width: 'auto',
              objectFit: 'cover',
              // If the image is narrower than the column, center horizontally:
              transform: 'translateX(0)'
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
