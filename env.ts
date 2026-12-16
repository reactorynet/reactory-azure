/**
 * The environment variables this module uses, shown on the `/environment` page.
 * Set `secret: true` for a value that must never be shown.
 */
const env = [
  {
    key: 'AZURE_CLIENT_ID',
    description: 'Client id of the Azure application.',
  },
  {
    key: 'AZURE_CLIENT_SECRET',
    description: 'Client secret of the Azure application.',
    secret: true,
  },
  {
    key: 'AZURE_TENANT_ID',
    description: 'Azure tenant that users sign in to.',
    defaultValue: 'organizations',
  },
  {
    key: 'AZURE_REDIRECT_URI',
    description: 'URL Azure sends users back to after they connect their account.',
  },
  {
    key: 'AZURE_TOKEN_ENCRYPTION_KEY',
    description: 'Key used to encrypt stored Azure tokens. Tokens stored with the previous key cannot be read after a change.',
    secret: true,
  },
  {
    key: 'AZURE_API_RATE_LIMIT',
    description: 'Read with the Azure settings. It has no effect at present.',
    defaultValue: '0',
  },
  {
    key: 'AZURE_AUTH_SUCCESS_REDIRECT',
    description: 'Page to open after an Azure account is connected. Built from REACTORY_APPLICATION_URL when not set.',
  },
  {
    key: 'AZURE_AUTH_FAILURE_REDIRECT',
    description: 'Page to open when an Azure account cannot be connected. Built from REACTORY_APPLICATION_URL when not set.',
  },
  {
    key: 'AZURE_WEBHOOK_NOTIFICATION_URL',
    description: 'URL Microsoft Graph sends change notifications to. Built from REACTORY_APPLICATION_URL when not set.',
  },
  {
    key: 'AZURE_STORAGE_CONNECTION_STRING',
    description: 'Azure Storage connection string. Contains credentials.',
    secret: true,
  },
  {
    key: 'AZURE_STORAGE_ACCOUNT_URL',
    description: 'URL of the Azure Storage account.',
  },
  {
    key: 'AZURE_STORAGE_ACCOUNT',
    description: 'Name of the Azure Storage account.',
  },
  {
    key: 'AZURE_STORAGE_KEY',
    description: 'Access key of the Azure Storage account.',
    secret: true,
  },
  {
    key: 'REACTORY_APPLICATION_URL',
    description: 'Public URL of the web application. Used to send users back after they sign in to an external service.',
  },
  {
    key: 'GOOGLE_AI_API_URL',
    description: 'Base URL of the Google AI API.',
  },
  {
    key: 'GOOGLE_AI_STUDIO_API_KEY',
    description: 'Google AI Studio API key used by the AI agents.',
    secret: true,
  },
  {
    key: 'GOOGLE_AI_STUDIO_PROJECT_ID',
    description: 'Google Cloud project id used with Google AI Studio.',
  },
  {
    key: 'GOOGLE_AI_STUDIO_MODEL_ID',
    description: 'Gemini model the AI agents use.',
    defaultValue: 'gemini-2.5-pro',
  },
];

export default env;
