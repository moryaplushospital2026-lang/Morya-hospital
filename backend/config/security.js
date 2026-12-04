const insecureSecrets = new Set(["dev_secret", "change_this_to_a_long_random_secret"]);

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32 || insecureSecrets.has(secret)) {
    throw new Error("JWT_SECRET must be a unique random value of at least 32 characters");
  }

  return secret;
}

export function validateSecurityConfig() {
  getJwtSecret();
}
