import { LucideIcon, Leaf, Recycle, MapPin, Lightbulb } from 'lucide-react';
import { Language } from './types';

export const APP_NAME = "EcoScan AI";

export const TRANSLATIONS = {
  es: {
    appName: "EcoScan AI",
    heroTitle: "Recicla Mejor.",
    heroSubtitle: "Vive Verde.",
    heroDescription: "Escanea residuos para obtener una guía instantánea de reciclaje local.",
    tapToScan: "Toca para Escanear",
    analyzingTitle: "Analizando...",
    analyzingDesc: "Identificando material y buscando puntos verdes cercanos.",
    errorTitle: "Ups, algo salió mal",
    retry: "Intentar de nuevo",
    cameraPermissionError: "No se pudo acceder a la cámara. Por favor verifica los permisos.",
    manualUpload: "Subir Foto Manualmente",
    back: "Volver",
    pointAtObject: "Apunta al producto o residuo",
    gallery: "GALERÍA",
    resultLinksTitle: "Enlaces y Ubicaciones",
    webResult: "Resultado Web",
    mapResult: "Ubicación en Mapa",
    didYouKnow: "¿Sabías qué?",
    didYouKnowText: "Lavar los envases antes de reciclar aumenta la probabilidad de que sean procesados correctamente en un 90%.",
    scanAnother: "Escanear Otro",
    analysisError: "No pudimos analizar la imagen. Intenta de nuevo.",
    genericWebTitle: "Resultado Web",
    genericMapTitle: "Ubicación en Mapa"
  },
  en: {
    appName: "EcoScan AI",
    heroTitle: "Recycle Better.",
    heroSubtitle: "Live Green.",
    heroDescription: "Scan waste for an instant guide on local recycling.",
    tapToScan: "Tap to Scan",
    analyzingTitle: "Analyzing...",
    analyzingDesc: "Identifying material and finding nearby green spots.",
    errorTitle: "Oops, something went wrong",
    retry: "Try Again",
    cameraPermissionError: "Could not access camera. Please check permissions.",
    manualUpload: "Upload Photo Manually",
    back: "Back",
    pointAtObject: "Point at the product or waste",
    gallery: "GALLERY",
    resultLinksTitle: "Links & Locations",
    webResult: "Web Result",
    mapResult: "Map Location",
    didYouKnow: "Did you know?",
    didYouKnowText: "Rinsing containers before recycling increases the likelihood of them being processed correctly by 90%.",
    scanAnother: "Scan Another",
    analysisError: "We couldn't analyze the image. Please try again.",
    genericWebTitle: "Web Result",
    genericMapTitle: "Map Location"
  }
};

export const getSystemInstruction = (lang: Language) => `
You are an expert eco-assistant and materials scientist. Your goal is to analyze images of waste, packaging, or products and provide actionable, local advice in ${lang === 'es' ? 'SPANISH' : 'ENGLISH'}.

Your response MUST be formatted in Clean Markdown.
Structure your response exactly like this:

# [Object Name]
**Material:** [Material Type]
**Recyclability:** [High/Medium/Low/None]

## ♻️ Disposal Guide
[Concise instructions on how to prepare/dispose of it. Be specific about separation.]

## 📍 Local Places
[This section will be populated by the Google Maps tool. Explicitly mention nearby recycling centers if found.]

## 💡 Upcycling Idea
[A creative, simple DIY idea to reuse this item instead of throwing it away.]

## 🌿 Sustainable Alternative
[A brief suggestion for a more eco-friendly product to buy next time.]

Tone: Encouraging, practical, and concise.
`;
