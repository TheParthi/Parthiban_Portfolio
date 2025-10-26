'use server';

/**
 * @fileOverview Generates a personalized introduction based on user skills and experience, adjusting details based on the content requested.
 *
 * - aiPoweredIntro - A function that generates a dynamic introduction.
 * - AIPoweredIntroInput - The input type for the aiPoweredIntro function.
 * - AIPoweredIntroOutput - The return type for the aiPoweredIntro function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredIntroInputSchema = z.object({
  skills: z.string().describe('The user\'s skills and areas of expertise.'),
  experience: z.string().describe('The user\'s professional experience.'),
  requestedContent: z.string().describe('The specific content the user is requesting the introduction for, e.g., a portfolio, a resume, etc.'),
});
export type AIPoweredIntroInput = z.infer<typeof AIPoweredIntroInputSchema>;

const AIPoweredIntroOutputSchema = z.object({
  introduction: z.string().describe('A personalized introduction based on the user\'s skills and experience, tailored to the requested content.'),
});
export type AIPoweredIntroOutput = z.infer<typeof AIPoweredIntroOutputSchema>;

export async function aiPoweredIntro(input: AIPoweredIntroInput): Promise<AIPoweredIntroOutput> {
  return aiPoweredIntroFlow(input);
}

const aiPoweredIntroPrompt = ai.definePrompt({
  name: 'aiPoweredIntroPrompt',
  input: {schema: AIPoweredIntroInputSchema},
  output: {schema: AIPoweredIntroOutputSchema},
  prompt: `You are an AI assistant designed to create compelling introductory statements.

  Based on the user's provided skills, experience, and the specific content they are requesting the introduction for, generate a personalized and engaging introduction.

  Skills: {{{skills}}}
  Experience: {{{experience}}}
  Requested Content: {{{requestedContent}}}

  Introduction:
`,
});

const aiPoweredIntroFlow = ai.defineFlow(
  {
    name: 'aiPoweredIntroFlow',
    inputSchema: AIPoweredIntroInputSchema,
    outputSchema: AIPoweredIntroOutputSchema,
  },
  async input => {
    const {output} = await aiPoweredIntroPrompt(input);
    return output!;
  }
);
