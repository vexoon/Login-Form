import {
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
  Paper,
  Container,
  Avatar,
} from "@mui/material";
import { useState, useEffect } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";

import { useNavigate } from "react-router-dom";

const initialFormData = {
  email: "",
  password: "",
  terms: false,
};

export default function Login() {
  const [form, setForm] = useState(initialFormData);
  const [isValid, setIsValid] = useState(false);
  const [errors, setErrors] = useState({
    email: false,
    password: false,
    terms: false,
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
        navigate("/success");
    }
  }

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      );
  };

  function validatePassword(password) {
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    return passwordRegex.test(password);
  }

  const handleChange = (e) => {
    let { value, type, checked, name } = e.target;
    value = type === "checkbox" ? checked : value;
    setForm({ ...form, [name]: value });

    if (name === "email") {
      if (validateEmail(value)) {
        setErrors({ ...errors, [name]: false });
      } else {
        setErrors({ ...errors, [name]: true });
      }
    }
    if (name === "password") {
      if (validatePassword(value)) {
        setErrors({ ...errors, [name]: false });
      } else {
        setErrors({ ...errors, [name]: true });
      }
    }
    if (name === "terms") {
      if (checked) {
        setErrors({ ...errors, [name]: false });
      } else {
        setErrors({ ...errors, [name]: true });
      }
    }
  };

  useEffect(() => {
    if (
      validateEmail(form.email) &&
      validatePassword(form.password) &&
      form.terms
    ) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [form]);

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 5,

          borderRadius: "28px",

          background: "rgba(255,255,255,0.9)",

          border: "1px solid rgba(0,0,0,0.06)",

          boxShadow: `
      0px 1px 2px rgba(0,0,0,0.04),
      0px 8px 24px rgba(0,0,0,0.06),
      0px 16px 48px rgba(0,0,0,0.06)
    `,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "black",
            width: 48,
            height: 48,
            mb: 2,
          }}
        >
          <LockOutlinedIcon />
        </Avatar>

        <Typography component="h1" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Sign In
        </Typography>

        {/* FORM */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "100%",
          }}
        >
          <Stack spacing={1}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<GitHubIcon />}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                py: 1.2,
                fontWeight: 500,
              }}
            >
              Continue with GitHub
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<GoogleIcon />}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                py: 1.2,
                fontWeight: 500,
              }}
            >
              Continue with Google
            </Button>
          </Stack>

          <Divider sx={{ my: 2 }}>OR</Divider>

          <TextField
            onChange={handleChange}
            value={form.email}
            label="Email*"
            name="email"
            error={errors.email}
            helperText={
              errors.email ? "Please enter a valid email address" : ""
            }
            slotProps={{
              htmlInput: { "data-cy": "email-input" },
            }}
          />

          <TextField
            onChange={handleChange}
            value={form.password}
            type="password"
            label="Password*"
            name="password"
            error={errors.password}
            helperText={
              errors.password
                ? "It must contain at least 8 characters, including uppercase letters, lowercase letters, digits, and special characters."
                : ""
            }
            slotProps={{
              htmlInput: { "data-cy": "password-input" },
            }}
          />

          <FormControlLabel
            control={
              <Checkbox
                onChange={handleChange}
                checked={form.terms}
                name="terms"
                slotProps={{
                  input: { "data-cy": "terms-checkbox" }, // İçerideki gerçek inputa ulaşır
                }}
                color={errors.terms ? "error" : "primary"}
              />
            }
            label="I accept the Privacy Policy"
            sx={{ color: errors.terms ? "error.main" : "inherit" }}
          />

          <Button
            fullWidth
            size="large"
            sx={{ mt: 1, borderRadius: 3 }}
            disabled={!isValid}
            variant="contained"
            data-cy="submit-button"
            type="submit"
          >
            Sign In With Email And Password
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
