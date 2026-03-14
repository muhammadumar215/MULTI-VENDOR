export const signupValidation = (formData) => {
  const errors = {};

  // Username
  if (!formData.username.trim()) {
    errors.username = "Username is required";
  }
  else {
    const usernamePattern = /^[a-zA-Z0-9_ ]{3,20}$/;
    if (!usernamePattern.test(formData.username)) {
      errors.username = "Username must be 3–20 characters (letters, numbers, underscore)";
    }
  }

  // Email
  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } 
  else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      errors.email = "Please enter a valid email";
    }
  }

  // Password
  if (!formData.password.trim()) {
    errors.password = "Password is required";
  }
  else {
    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!passwordPattern.test(formData.password)) {
      errors.password = "Password must be 8+ characters with uppercase, lowercase, number & symbol";
    }
  }
  return errors;
}

export const loginValidation = (formData) => {
  const errors = {};

  // Email
  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } 
  else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      errors.email = "Please enter a valid email";
    }
  }

  // Password
  if (!formData.password.trim()) {
    errors.password = "Password is required";
  }
  return errors;
}



