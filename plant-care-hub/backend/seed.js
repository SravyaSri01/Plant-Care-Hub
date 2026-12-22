const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Plant = require('./models/plantModel');

const samplePlants = [
  {
    name: 'Tulsi',
    species: 'Ocimum tenuiflorum',
    waterLevel: 75,
    sunlight: 90,
    notes: 'Sacred plant, keep in full sun. Water daily in summer.',
    imageUrl: '',
  },
  {
    name: 'Aloe Vera',
    species: 'Aloe barbadensis miller',
    waterLevel: 30,
    sunlight: 80,
    notes: 'Drought tolerant. Water every 2-3 weeks. Avoid overwatering.',
    imageUrl: '',
  },
  {
    name: 'Money Plant',
    species: 'Epipremnum aureum',
    waterLevel: 55,
    sunlight: 45,
    notes: 'Great for indoors. Tolerates low light. Water when topsoil is dry.',
    imageUrl: '',
  },
  {
    name: 'Rose',
    species: 'Rosa hybrid',
    waterLevel: 65,
    sunlight: 85,
    notes: 'Needs full sun and regular watering. Prone to aphids in summer.',
    imageUrl: '',
  },
  {
    name: 'Peace Lily',
    species: 'Spathiphyllum wallisii',
    waterLevel: 60,
    sunlight: 35,
    notes: 'Thrives in shade. Droops when thirsty — a good natural indicator.',
    imageUrl: '',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Plant.deleteMany();
    console.log('🗑️  Cleared existing plants');

    await Plant.insertMany(samplePlants);
    console.log('🌱 Inserted 5 sample plants');

    await mongoose.disconnect();
    console.log('✅ Done! Disconnected from MongoDB');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seed();
