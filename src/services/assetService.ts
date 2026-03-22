import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export type VisualPackage = 'CRYSTAL_ASCENSION' | 'OBSIDIAN_RITUAL' | 'VOID_TECH' | 'HYBRID_MYTH_TECH';

export const VISUAL_PROMPTS = {
  CRYSTAL_ASCENSION: {
    splash: "Design a luminous crystalline splash screen for a space-age DAW called THREEEYED OS. Use refractive ice-blue and white crystal shards forming a triangular three-eyed glyph. Light beams pass through the facets, creating spectral rainbows. Background is soft white fog with floating particles. Style: hyper-futuristic, divine, clean, ascendant.",
    logo: "Create a crystal-carved triangular glyph with three glowing eyes. Edges are sharp, refractive, and translucent. Color palette: ice blue, white, subtle gold highlights.",
    brain: {
      ARCHITECT: "A crystalline architectural blueprint, refractive ice-blue lines, divine, futuristic.",
      ALCHEMIST: "A swirling vortex of crystal shards and light beams, refractive, magical.",
      ORACLE: "A crystal eye looking through a prism, ice-blue and white, all-seeing."
    }
  },
  OBSIDIAN_RITUAL: {
    splash: "Design an obsidian-black splash screen with gold myth-tech glyphs. A three-eyed triangular symbol carved into volcanic glass. Gold light leaks from the cracks. Atmosphere: ancient, powerful, ceremonial.",
    logo: "An obsidian triangle with three golden eyes. Carved like a ritual tablet. Edges chipped and ancient, but glowing with futuristic circuitry.",
    brain: {
      ARCHITECT: "Gold lines etching themselves into obsidian, forming a complex structure, ancient-futuristic.",
      ALCHEMIST: "A swirling vortex of molten gold and obsidian fragments, ceremonial, powerful.",
      ORACLE: "An obsidian eye with a gold iris, glowing with ancient knowledge."
    }
  },
  VOID_TECH: {
    splash: "Design a void-black splash screen with neon cyan and purple glyphs. A floating three-eyed symbol made of neon lines. Minimal, cyber-occult, high contrast.",
    logo: "A neon-lined triangular glyph with three glowing eyes. Colors: cyan, purple, magenta. Sharp, digital, holographic.",
    brain: {
      ARCHITECT: "Neon cyan and purple architectural lines in a void, minimal, cyberpunk.",
      ALCHEMIST: "A swirling vortex of neon light trails, cyan and purple, digital alchemy.",
      ORACLE: "A neon eye made of holographic lines, cyan and purple, digital oracle."
    }
  },
  HYBRID_MYTH_TECH: {
    splash: "Design a hybrid myth-tech splash screen combining crystal, obsidian, and neon. A three-eyed glyph made of obsidian core, crystal facets, and neon outlines. Background: shifting between void black and refractive crystal light.",
    logo: "A triangular glyph with: obsidian base, crystal facets, neon cyan/purple edge lighting. Three eyes glow gold.",
    brain: {
      ARCHITECT: "A hybrid architectural blueprint combining obsidian stone and neon lines, blue and gold.",
      ALCHEMIST: "A swirling vortex of golden energy, crystal shards, and neon trails, magical and high tech.",
      ORACLE: "A cosmic eye looking through a crystalline prism with neon outlines, divine and digital."
    }
  }
};

export async function generateVisualAsset(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Asset generation failed:", error);
    return null;
  }
}
