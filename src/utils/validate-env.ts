export function validateEnv(): void {
  const token = process.env.MURAL_API_TOKEN;
  
  if (!token) {
    throw new Error(
      'MURAL_API_TOKEN environment variable is required.\n\n' +
      'Set it with:\n' +
      '  export MURAL_API_TOKEN="your-api-token"\n\n' +
      'Or run authentication setup:\n' +
      '  mural-cli auth --setup\n\n' +
      'Get your token from: https://app.mural.co/me/apps'
    );
  }
}
