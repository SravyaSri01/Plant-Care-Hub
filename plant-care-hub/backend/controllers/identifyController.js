const asyncHandler = require('express-async-handler');
const axios = require('axios');
const fs = require('fs');

// Mock plant identification database
const MOCK_PLANTS = [
  { name: 'Tulsi', species: 'Ocimum tenuiflorum', family: 'Lamiaceae', watering: 'Frequent', sunlight: 85, waterLevel: 70, confidence: 0.91, notes: 'Sacred plant, water daily in summer.' },
  { name: 'Aloe Vera', species: 'Aloe barbadensis miller', family: 'Asphodelaceae', watering: 'Minimum', sunlight: 80, waterLevel: 25, confidence: 0.88, notes: 'Drought tolerant. Water every 2-3 weeks.' },
  { name: 'Money Plant', species: 'Epipremnum aureum', family: 'Araceae', watering: 'Average', sunlight: 45, waterLevel: 55, confidence: 0.85, notes: 'Great indoors. Tolerates low light.' },
  { name: 'Rose', species: 'Rosa hybrid', family: 'Rosaceae', watering: 'Average', sunlight: 85, waterLevel: 65, confidence: 0.93, notes: 'Needs full sun and regular watering.' },
  { name: 'Peace Lily', species: 'Spathiphyllum wallisii', family: 'Araceae', watering: 'Average', sunlight: 35, waterLevel: 60, confidence: 0.87, notes: 'Thrives in shade. Droops when thirsty.' },
  { name: 'Snake Plant', species: 'Sansevieria trifasciata', family: 'Asparagaceae', watering: 'Minimum', sunlight: 50, waterLevel: 30, confidence: 0.90, notes: 'Very hardy. Water every 2-6 weeks.' },
  { name: 'Basil', species: 'Ocimum basilicum', family: 'Lamiaceae', watering: 'Frequent', sunlight: 80, waterLevel: 75, confidence: 0.89, notes: 'Pinch flowers to promote leaf growth.' },
  { name: 'Fern', species: 'Nephrolepis exaltata', family: 'Lomariopsidaceae', watering: 'Frequent', sunlight: 40, waterLevel: 80, confidence: 0.84, notes: 'Loves humidity. Mist leaves regularly.' },
];

// @desc  Identify plant from uploaded image
// @route POST /api/plants/identify
const identifyPlant = asyncHandler(async (req, res) => {
  const apiKey = process.env.PLANTNET_API_KEY;
  let identificationResult = null;

  // Try PlantNet API if key is provided
  if (apiKey && apiKey !== 'your_plantnet_api_key_here' && req.file) {
    try {
      const FormData = require('form-data');
      const form = new FormData();

      // Get image data - either from Cloudinary URL or buffer
      if (req.file.path) {
        // Cloudinary - fetch and attach
        const imageRes = await axios.get(req.file.path, { responseType: 'stream' });
        form.append('images', imageRes.data, { filename: 'plant.jpg', contentType: 'image/jpeg' });
      } else if (req.file.buffer) {
        form.append('images', req.file.buffer, { filename: 'plant.jpg', contentType: req.file.mimetype });
      }

      form.append('organs', 'leaf');

      const response = await axios.post(
        `https://my-api.plantnet.org/v2/identify/all?api-key=${apiKey}&lang=en&include-related-images=false`,
        form,
        { headers: form.getHeaders(), timeout: 15000 }
      );

      const best = response.data.results?.[0];
      if (best) {
        identificationResult = {
          name: best.species?.commonNames?.[0] || best.species?.scientificNameWithoutAuthor || 'Unknown Plant',
          species: best.species?.scientificNameWithoutAuthor || '',
          family: best.species?.family?.scientificNameWithoutAuthor || '',
          confidence: parseFloat((best.score * 100).toFixed(1)),
          watering: 'Average',
          sunlight: 60,
          waterLevel: 55,
          notes: `Identified via PlantNet. Scientific name: ${best.species?.scientificNameWithoutAuthor}`,
          isMock: false,
          source: 'PlantNet API',
        };
      }
    } catch (err) {
      console.warn('PlantNet API error, using mock:', err.message);
    }
  }

  // Fallback to structured mock if API not available or failed
  if (!identificationResult) {
    const plant = MOCK_PLANTS[Math.floor(Math.random() * MOCK_PLANTS.length)];
    // Add small variance to confidence
    const conf = Math.min(99, Math.max(70, plant.confidence * 100 + (Math.random() * 6 - 3)));
    identificationResult = {
      ...plant,
      confidence: parseFloat(conf.toFixed(1)),
      isMock: true,
      source: 'Demo mode — add PLANTNET_API_KEY for real identification',
    };
  }

  // Include the uploaded image URL if available
  const imageUrl = req.file?.path || '';

  res.json({
    success: true,
    data: {
      ...identificationResult,
      imageUrl,
      identifiedAt: new Date().toISOString(),
    },
  });
});

module.exports = { identifyPlant };
