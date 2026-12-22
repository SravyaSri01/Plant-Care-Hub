const asyncHandler = require('express-async-handler');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const axios = require('axios');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const DISEASES = [
  { name: 'Powdery Mildew', nameHi: 'पाउडरी फफूंद', nameTe: 'పౌడరీ మిల్డ్యూ', confidence: 0.91,
    treatments: { en: ['Remove affected leaves immediately','Apply neem oil spray weekly','Improve air circulation'], hi: ['प्रभावित पत्तियों को तुरंत हटाएं','नीम तेल स्प्रे करें'], te: ['ప్రభావిత ఆకులను వెంటనే తొలగించండి','వేప నూనె స్ప్రే చేయండి'] } },
  { name: 'Healthy Plant', nameHi: 'स्वस्थ पौधा', nameTe: 'ఆరోగ్యకరమైన మొక్క', confidence: 0.95,
    treatments: { en: ['Plant looks healthy! Continue regular watering','Maintain current sunlight exposure'], hi: ['पौधा स्वस्थ! नियमित पानी जारी रखें'], te: ['మొక్క ఆరోగ్యంగా ఉంది! నీరు పోయడం కొనసాగించండి'] } }
];

const analyzeWithGemini = async (imageSource, lang = 'en') => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const langMap = { en: 'English', hi: 'Hindi', te: 'Telugu' };
    let imageData;

    if (imageSource.startsWith('http')) {
      const response = await axios.get(imageSource, { responseType: 'arraybuffer' });
      imageData = Buffer.from(response.data).toString('base64');
    } else {
      imageData = fs.readFileSync(imageSource).toString("base64");
    }

    const prompt = `You are an expert Agricultural Pathologist and Botanist. 
    Analyze the attached plant image with high precision.
    
    TASKS:
    1. Identify the plant species and the specific disease symptoms (spots, wilting, mold, or discoloration).
    2. If the plant is healthy, explicitly state it is healthy.
    3. If a disease is found, provide its common name and the scientific name.
    4. Provide 3-4 actionable, organic, and chemical treatment steps.
    5. Assess the severity based on the spread of symptoms in the image.

    OUTPUT FORMAT: You must respond ONLY with a valid JSON object:
    {
      "diseaseName": "Name of Disease",
      "confidence": 0.95,
      "treatments": ["Step 1", "Step 2", "Step 3"],
      "severity": "mild|moderate|severe",
      "isHealthy": false
    }

    LANGUAGE: Please provide all text values in ${langMap[lang] || 'English'}.`;

    const result = await model.generateContent([
      prompt,
      { inlineData: { data: imageData, mimeType: "image/jpeg" } },
    ]);

    const text = result.response.text();
    const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());

    return {
      diseaseName: parsed.diseaseName || 'Unknown',
      confidence: parsed.confidence || 0.8,
      treatments: parsed.treatments || [],
      severity: parsed.severity || 'moderate',
      source: 'Google Gemini AI',
      isMock: false,
    };
  } catch (err) {
    console.error('Gemini error:', err.message);
    return null;
  }
};

const diagnosePlant = asyncHandler(async (req, res) => {
  const lang = req.body.lang || 'en';
  const imageUrl = req.file?.path || '';
  let result = null;

  if (req.file) {
    result = await analyzeWithGemini(req.file.path, lang);
  }

  if (!result) {
    const disease = DISEASES[0]; // Fallback
    result = {
      diseaseName: lang === 'hi' ? disease.nameHi : lang === 'te' ? disease.nameTe : disease.name,
      confidence: 0.75,
      treatments: disease.treatments[lang] || disease.treatments.en,
      severity: 'moderate',
      source: 'Demo Mode (AI Failed)',
      isMock: true,
    };
  }

  res.json({ success: true, data: { ...result, confidencePercent: Math.round(result.confidence * 100), imageUrl, analysedAt: new Date().toISOString() } });
});

module.exports = { diagnosePlant };