'use server';
/**
 * @fileOverview Flow para gerar uma imagem de um prato de Natal.
 *
 * - generateDishImage - Gera uma imagem com base em pratos doces e salgados.
 * - GenerateDishImageInput - O tipo de entrada para a função.
 * - GenerateDishImageOutput - O tipo de retorno para a função.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateDishImageInputSchema = z.object({
  savoryDish: z.string().describe('O prato salgado a ser incluído na imagem.'),
  sweetDish: z.string().describe('O prato doce a ser incluído na imagem.'),
});
export type GenerateDishImageInput = z.infer<
  typeof GenerateDishImageInputSchema
>;

const GenerateDishImageOutputSchema = z.object({
  imageUrl: z.string().describe('A URL da imagem gerada como um data URI.'),
});
export type GenerateDishImageOutput = z.infer<
  typeof GenerateDishImageOutputSchema
>;

export async function generateDishImage(
  input: GenerateDishImageInput
): Promise<GenerateDishImageOutput> {
  return await generateDishImageFlow(input);
}

const generateDishImageFlow = ai.defineFlow(
  {
    name: 'generateDishImageFlow',
    inputSchema: GenerateDishImageInputSchema,
    outputSchema: GenerateDishImageOutputSchema,
  },
  async ({ savoryDish, sweetDish }) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Uma foto de dar água na boca de uma mesa de Natal festiva com ${savoryDish} e ${sweetDish}. A imagem deve ser quente, convidativa e com iluminação cinematográfica.`,
    });

    if (!media.url) {
      throw new Error('A imagem não pôde ser gerada.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
