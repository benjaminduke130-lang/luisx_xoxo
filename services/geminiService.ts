
import { GoogleGenAI, Type } from "@google/genai";
import type { GeneratedContent } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        posts: {
            type: Type.ARRAY,
            description: "Una lista de 3 opciones de texto para la publicación en redes sociales. Cada opción debe tener un tono único, atractivo y usar emojis.",
            items: {
                type: Type.OBJECT,
                properties: {
                    text: {
                        type: Type.STRING,
                        description: "El contenido de la publicación con emojis."
                    }
                },
                required: ["text"]
            }
        },
        hashtags: {
            type: Type.ARRAY,
            description: "Una lista de exactamente 5 hashtags relevantes y populares.",
            items: {
                type: Type.STRING,
                description: "Un hashtag, empezando con #."
            }
        }
    },
    required: ["posts", "hashtags"]
};


export const generateSocialMediaPosts = async (keyword: string): Promise<GeneratedContent> => {
    const prompt = `
    Actúa como un experto en marketing de redes sociales. Basado en la palabra clave "${keyword}", genera contenido para una publicación en redes sociales. El contenido debe estar en español.
    
    Requisitos:
    1. Crea 3 opciones de texto para la publicación. Cada opción debe tener un tono único y atractivo (por ejemplo: uno divertido, uno informativo, uno inspirador) y usar emojis relevantes.
    2. Crea una lista de exactamente 5 hashtags relevantes y populares relacionados con la palabra clave.

    Devuelve el resultado estrictamente en el formato JSON especificado en el schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8,
                topP: 0.9,
            },
        });

        const jsonText = response.text.trim();
        const parsedContent = JSON.parse(jsonText) as GeneratedContent;
        
        // Basic validation
        if (!parsedContent.posts || !parsedContent.hashtags || parsedContent.posts.length === 0 || parsedContent.hashtags.length === 0) {
            throw new Error("La respuesta de la API no tiene el formato esperado.");
        }

        return parsedContent;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("No se pudo generar el contenido. Por favor, revisa la palabra clave y tu configuración de API.");
    }
};
