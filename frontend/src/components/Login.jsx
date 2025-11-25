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
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { AppProvider } from '@toolpad/core/AppProvider';
import { SignInPage } from '@toolpad/core/SignInPage';
import { useTheme } from '@mui/material/styles';
import { useForm, Controller } from 'react-hook-form';

const providers = [{ id: 'credentials', name: 'Email and Password' }];

export default function SlotsSignIn() {
  const theme = useTheme();
  const [message, setMessage] = React.useState("");
  
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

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
            id="input-with-icon-textfield"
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
            value: 6,
            message: 'Password must be at least 6 characters',
          },
        }}
        render={({ field }) => (
          <FormControl sx={{ my: 2 }} fullWidth variant="outlined" error={!!errors.password}>
            <InputLabel size="small" htmlFor="outlined-adornment-password">
              Password
            </InputLabel>
            <OutlinedInput
              {...field}
              id="outlined-adornment-password"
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

  function CustomButton() {
    return (
      <Button
        type="submit"
        variant="outlined"
        color="info"
        size="small"
        disableElevation
        fullWidth
        sx={{ my: 2 }}
      >
        Log In
      </Button>
    );
  }

  function SignUpLink() {
    return (
      <Link href="/register" variant="body2">
        Sign up
      </Link>
    );
  }

  function ForgotPasswordLink() {
    return (
      <Link href="/" variant="body2">
        Forgot password?
      </Link>
    );
  }

  function Title() {
    return <h2 style={{ marginBottom: 8 }}>Login</h2>;
  }

  function Subtitle() {
    if (!message) return null;
    
    return (
      <Alert sx={{ mb: 2, px: 1, py: 0.25, width: '100%' }} severity="error">
        {message}
      </Alert>
    );
  }

  function RememberMeCheckbox() {
    return (
      <Controller
        name="remember"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            label="Remember me"
            control={
              <Checkbox
                {...field}
                checked={field.value}
                color="primary"
                sx={{ padding: 0.5, '& .MuiSvgIcon-root': { fontSize: 20 } }}
              />
            }
            slotProps={{
              typography: {
                color: 'textSecondary',
                fontSize: theme.typography.pxToRem(14),
              },
            }}
          />
        )}
      />
    );
  }

  const onSubmit = async (data) => {
    const { email, password, remember } = data;
    
    // Replace this with your actual authentication logic
    if (email === 'user@example.com' && password === 'password123') {
      // Successful login
      setMessage("");
      alert(`Login successful! Remember me: ${remember}`);
      // Redirect or perform other actions
    } else {
      // Failed login
      setMessage("Invalid Username or Password");
    }
  };

  const handleSignIn = (provider, formData) => {
    handleSubmit(onSubmit)();
  };

  return (
    <AppProvider theme={theme}>
      <SignInPage
        signIn={handleSignIn}
        slots={{
          title: Title,
          subtitle: Subtitle,
          emailField: CustomEmailField,
          passwordField: CustomPasswordField,
          submitButton: CustomButton,
          signUpLink: SignUpLink,
          rememberMe: RememberMeCheckbox,
          forgotPasswordLink: ForgotPasswordLink,
        }}
        slotProps={{ form: { noValidate: true } }}
        providers={providers}
      />
    </AppProvider>
  );
}