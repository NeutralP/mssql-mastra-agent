import { createAzure } from '@ai-sdk/azure';

export const azure  = createAzure({
  resourceName: process.env.AZURE_OPENAI_RESOURCE_NAME!,
  apiKey: process.env.AZURE_OPENAI_KEY!,
});

export function azureProvider(deployment?: string) {
  return azure(
    deployment ?? process.env.AZURE_OPENAI_CHAT_DEPLOYMENT!
  );
}