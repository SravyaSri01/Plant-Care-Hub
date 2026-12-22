const asyncHandler = require('express-async-handler');
const axios = require('axios');

// @desc  Search plants from Perenual API
// @route GET /api/library?q=rose&page=1
const searchPlants = asyncHandler(async (req, res) => {
  const { q = '', page = 1 } = req.query;
  const apiKey = process.env.PERENUAL_API_KEY;

  if (!apiKey || apiKey === 'your_perenual_api_key_here') {
    // Return mock library data
    return res.json({ success: true, isMock: true, data: getMockLibrary(q) });
  }

  try {
    const url = `https://perenual.com/api/species-list?key=${apiKey}&q=${encodeURIComponent(q)}&page=${page}`;
    const response = await axios.get(url);
    const plants = response.data.data.map((p) => ({
      id: p.id,
      name: p.common_name,
      scientificName: p.scientific_name?.[0] || '',
      family: p.family || '',
      imageUrl: p.default_image?.medium_url || '',
      watering: p.watering || 'Average',
      sunlight: Array.isArray(p.sunlight) ? p.sunlight.join(', ') : p.sunlight || 'Full Sun',
      cycle: p.cycle || 'Perennial',
    }));
    res.json({ success: true, isMock: false, data: plants, total: response.data.total });
  } catch (err) {
    console.warn('Perenual API error, using mock:', err.message);
    res.json({ success: true, isMock: true, data: getMockLibrary(q) });
  }
});

const getMockLibrary = (query) => {
  const all = [
    { id: 1, name: 'Rose', scientificName: 'Rosa', family: 'Rosaceae', imageUrl: '', watering: 'Average', sunlight: 'Full Sun', cycle: 'Perennial' },
    { id: 2, name: 'Tulsi (Holy Basil)', scientificName: 'Ocimum tenuiflorum', family: 'Lamiaceae', imageUrl: '', watering: 'Frequent', sunlight: 'Full Sun', cycle: 'Annual' },
    { id: 3, name: 'Aloe Vera', scientificName: 'Aloe barbadensis', family: 'Asphodelaceae', imageUrl: '', watering: 'Minimum', sunlight: 'Full Sun', cycle: 'Perennial' },
    { id: 4, name: 'Money Plant', scientificName: 'Epipremnum aureum', family: 'Araceae', imageUrl: '', watering: 'Average', sunlight: 'Part Shade', cycle: 'Perennial' },
    { id: 5, name: 'Jasmine', scientificName: 'Jasminum', family: 'Oleaceae', imageUrl: '', watering: 'Average', sunlight: 'Full Sun', cycle: 'Perennial' },
    { id: 6, name: 'Marigold', scientificName: 'Tagetes', family: 'Asteraceae', imageUrl: '', watering: 'Average', sunlight: 'Full Sun', cycle: 'Annual' },
    { id: 7, name: 'Fern', scientificName: 'Polypodiopsida', family: 'Various', imageUrl: '', watering: 'Frequent', sunlight: 'Part Shade', cycle: 'Perennial' },
    { id: 8, name: 'Cactus', scientificName: 'Cactaceae', family: 'Cactaceae', imageUrl: '', watering: 'Minimum', sunlight: 'Full Sun', cycle: 'Perennial' },
  ];
  if (!query) return all;
  return all.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.scientificName.toLowerCase().includes(query.toLowerCase()));
};

module.exports = { searchPlants };
