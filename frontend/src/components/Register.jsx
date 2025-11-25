import * as React from 'react';
import {
  Button,
  FormControl,
  Checkbox,
  FormControlLabel,
  InputLabel,
  OutlinedInput,
  TextField,
  InputAdornment,
  Link,
  Alert,
  IconButton,
  FormHelperText,
} from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import PersonOutline from '@mui/icons-material/PersonOutline';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useForm, Controller } from 'react-hook-form';

export default function Register() {
  const [message, setMessage] = React.useState("");
  const [messageType, setMessageType] = React.useState("error");
  
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  // Watch password to validate confirmPassword
  const password = watch('password');

  function CustomFullNameField() {
    return (
      <Controller
        name="fullName"
        control={control}
        rules={{
          required: 'Full name is required',
          minLength: {
            value: 2,
            message: 'Name must be at least 2 characters',
          },
        }}
        render={({ field }) => (
          <TextField
            {...field}
            id="fullName-field"
            label="Full Name"
            type="text"
            size="small"
            fullWidth
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutline fontSize="inherit" />
                  </InputAdornment>
                ),
              },
            }}
            variant="outlined"
          />
        )}
      />
    );
  }

  function CustomEmailField() {
    return (
      <Controller
        name="email"
        control={control}
        rules={{
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address',
          },
        }}
        render={({ field }) => (
          <TextField
            {...field}
            id="email-field"
            label="Email"
            type="email"
            size="small"
            fullWidth
            error={!!errors.email}
            helperText={errors.email?.message}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountCircle fontSize="inherit" />
                  </InputAdornment>
                ),
              },
            }}
            variant="outlined"
            sx={{ mt: 2 }}
          />
        )}
      />
    );
  }

  function CustomPasswordField() {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
      event.preventDefault();
    };

    return (
      <Controller
        name="password"
        control={control}
        rules={{
          required: 'Password is required',
          minLength: {
            value: 8,
            message: 'Password must be at least 8 characters',
          },
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            message: 'Password must contain uppercase, lowercase, and number',
          },
        }}
        render={({ field }) => (
          <FormControl sx={{ my: 2 }} fullWidth variant="outlined" error={!!errors.password}>
            <InputLabel size="small" htmlFor="password-field">
              Password
            </InputLabel>
            <OutlinedInput
              {...field}
              id="password-field"
              type={showPassword ? 'text' : 'password'}
              size="small"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? (
                      <VisibilityOff fontSize="inherit" />
                    ) : (
                      <Visibility fontSize="inherit" />
                    )}
                  </IconButton>
                </InputAdornment>
              }
              label="Password"
            />
            {errors.password && (
              <FormHelperText>{errors.password.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />
    );
  }

  function CustomConfirmPasswordField() {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
      event.preventDefault();
    };

    return (
      <Controller
        name="confirmPassword"
        control={control}
        rules={{
          required: 'Please confirm your password',
          validate: (value) =>
            value === password || 'Passwords do not match',
        }}
        render={({ field }) => (
          <FormControl sx={{ mb: 2 }} fullWidth variant="outlined" error={!!errors.confirmPassword}>
            <InputLabel size="small" htmlFor="confirm-password-field">
              Confirm Password
            </InputLabel>
            <OutlinedInput
              {...field}
              id="confirm-password-field"
              type={showPassword ? 'text' : 'password'}
              size="small"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? (
                      <VisibilityOff fontSize="inherit" />
                    ) : (
                      <Visibility fontSize="inherit" />
                    )}
                  </IconButton>
                </InputAdornment>
              }
              label="Confirm Password"
            />
            {errors.confirmPassword && (
              <FormHelperText>{errors.confirmPassword.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />
    );
  }

  function AgreeToTermsCheckbox() {
    return (
      <Controller
        name="agreeToTerms"
        control={control}
        rules={{
          required: 'You must agree to the terms and conditions',
        }}
        render={({ field }) => (
          <FormControl error={!!errors.agreeToTerms} fullWidth>
            <FormControlLabel
              label={
                <span style={{ fontSize: '0.875rem' }}>
                  I agree to the{' '}
                  <Link href="/terms" underline="hover">
                    Terms and Conditions
                  </Link>
                </span>
              }
              control={
                <Checkbox
                  {...field}
                  checked={field.value}
                  color="primary"
                  sx={{ padding: 0.5, '& .MuiSvgIcon-root': { fontSize: 20 } }}
                />
              }
            />
            {errors.agreeToTerms && (
              <FormHelperText sx={{ mt: 0 }}>
                {errors.agreeToTerms.message}
              </FormHelperText>
            )}
          </FormControl>
        )}
      />
    );
  }

  const onSubmit = async (data) => {
    const { fullName, email, password, agreeToTerms } = data;
    
    // Simulate API call
    try {
      // Replace this with your actual registration logic
      if (email === 'existing@example.com') {
        setMessageType("error");
        setMessage("This email is already registered");
        return;
      }
      
      // Simulate successful registration
      setMessageType("success");
      setMessage("Registration successful! Redirecting...");
      
      // Redirect after 2 seconds
      setTimeout(() => {
        // window.location.href = '/login';
        alert(`Account created for ${fullName}!`);
      }, 2000);
      
    } catch (error) {
      setMessageType("error");
      setMessage("Registration failed. Please try again.");
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '450px'
      }}>
        <h2 style={{ marginBottom: '8px', textAlign: 'center' }}>Create Account</h2>
        <p style={{ 
          textAlign: 'center', 
          color: '#666', 
          marginBottom: '24px',
          fontSize: '0.875rem'
        }}>
          Sign up to get started
        </p>

        {message && (
          <Alert 
            sx={{ mb: 2, px: 1, py: 0.25, width: '100%' }} 
            severity={messageType}
          >
            {message}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CustomFullNameField />
          <CustomEmailField />
          <CustomPasswordField />
          <CustomConfirmPasswordField />
          <AgreeToTermsCheckbox />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="medium"
            fullWidth
            sx={{ my: 2, py: 1.2 }}
          >
            Create Account
          </Button>

          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <span style={{ fontSize: '0.875rem', color: '#666' }}>
              Already have an account?{' '}
            </span>
            <Link href="/login" variant="body2" underline="hover">
              Log in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}