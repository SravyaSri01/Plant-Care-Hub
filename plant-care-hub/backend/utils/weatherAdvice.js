/**
 * Maps OpenWeather conditions to plant care advice in 3 languages.
 * Extend this map to cover more conditions as needed.
 */
const ADVICE_MAP = {
  Rain: {
    en: {
      title: 'Rainy Day 🌧️',
      advice: 'Skip watering today — the rain is doing the job for you! Ensure good drainage to prevent waterlogging.',
      tips: ['Check for overwatering signs', 'Ensure pots have drainage holes', 'Move sensitive plants indoors'],
    },
    hi: {
      title: 'बारिश का दिन 🌧️',
      advice: 'आज पानी देना छोड़ें — बारिश आपके लिए यह काम कर रही है! जलभराव से बचने के लिए अच्छी जल निकासी सुनिश्चित करें।',
      tips: ['अधिक पानी के संकेत जांचें', 'सुनिश्चित करें कि बर्तनों में जल निकासी छेद हों', 'संवेदनशील पौधों को घर के अंदर ले जाएं'],
    },
    te: {
      title: 'వర్షపు రోజు 🌧️',
      advice: 'ఈరోజు నీరు పోయడం మానుకోండి — వర్షం మీ తరపున పని చేస్తోంది! నీరు నిలవకుండా మంచి ప్రవాహాన్ని నిర్ధారించండి.',
      tips: ['అతిగా నీరు పోసిన సంకేతాలు తనిఖీ చేయండి', 'కుండీలకు నీరు వెళ్ళే రంధ్రాలు ఉన్నాయని నిర్ధారించండి', 'సున్నితమైన మొక్కలను లోపలికి తీసుకెళ్ళండి'],
    },
  },
  Drizzle: {
    en: {
      title: 'Light Drizzle 🌦️',
      advice: 'Light rain today — you may still need to water, but check soil moisture first.',
      tips: ['Check soil before watering', 'A light misting may suffice', 'Good day for transplanting'],
    },
    hi: {
      title: 'हल्की बूंदाबांदी 🌦️',
      advice: 'आज हल्की बारिश है — आपको अभी भी पानी देने की जरूरत हो सकती है, लेकिन पहले मिट्टी की नमी जांचें।',
      tips: ['पानी देने से पहले मिट्टी जांचें', 'हल्की धुंध पर्याप्त हो सकती है', 'प्रत्यारोपण के लिए अच्छा दिन'],
    },
    te: {
      title: 'తేలికపాటి చినుకులు 🌦️',
      advice: 'ఈరోజు తేలికపాటి వర్షం — మీరు ఇంకా నీరు పోయాల్సి ఉండవచ్చు, కానీ ముందు మట్టి తేమను తనిఖీ చేయండి.',
      tips: ['నీరు పోయే ముందు మట్టి తనిఖీ చేయండి', 'తేలికపాటి చిలకరింపు సరిపోవచ్చు', 'మొక్కలు మార్చడానికి మంచి రోజు'],
    },
  },
  Clear: {
    en: {
      title: 'Sunny Day ☀️',
      advice: 'Bright sunshine! Water your plants in the early morning or evening to reduce evaporation.',
      tips: ['Water at roots, not leaves', 'Check for wilting midday', 'Consider shade cloth for delicate plants'],
    },
    hi: {
      title: 'धूप का दिन ☀️',
      advice: 'तेज धूप! वाष्पीकरण कम करने के लिए सुबह जल्दी या शाम को पौधों को पानी दें।',
      tips: ['पत्तियों पर नहीं, जड़ों में पानी दें', 'दोपहर में मुरझाने की जांच करें', 'नाजुक पौधों के लिए छाया कपड़ा लगाएं'],
    },
    te: {
      title: 'ఎండగల రోజు ☀️',
      advice: 'తేజమైన సూర్యకాంతి! ఆవిరి తగ్గించడానికి తెల్లవారుజామున లేదా సాయంత్రం మొక్కలకు నీరు పోయండి.',
      tips: ['ఆకులపై కాదు, వేర్లలో నీరు పోయండి', 'మధ్యాహ్నం వాడిపోతున్నాయా తనిఖీ చేయండి', 'సున్నితమైన మొక్కలకు నీడ వేయండి'],
    },
  },
  Clouds: {
    en: {
      title: 'Cloudy Day ⛅',
      advice: 'Overcast skies — great conditions for most plants. Normal watering schedule applies.',
      tips: ['Ideal for new plant cuttings', 'Good time to repot', 'Check soil before watering'],
    },
    hi: {
      title: 'बादलों वाला दिन ⛅',
      advice: 'आकाश में बादल हैं — अधिकांश पौधों के लिए अच्छी स्थिति। सामान्य पानी देने का शेड्यूल लागू होता है।',
      tips: ['नई पौधों की कलमों के लिए आदर्श', 'दोबारा लगाने का अच्छा समय', 'पानी देने से पहले मिट्टी जांचें'],
    },
    te: {
      title: 'మేఘావృతమైన రోజు ⛅',
      advice: 'మేఘావృతమైన ఆకాశం — చాలా మొక్కలకు మంచి పరిస్థితులు. సాధారణ నీటిపారుదల షెడ్యూల్ వర్తిస్తుంది.',
      tips: ['కొత్త మొక్కల కట్టింగులకు అనువైనది', 'మళ్ళీ నాటడానికి మంచి సమయం', 'నీరు పోయే ముందు మట్టి తనిఖీ చేయండి'],
    },
  },
  Thunderstorm: {
    en: {
      title: 'Thunderstorm ⛈️',
      advice: 'Storm incoming! Move potted plants to shelter and secure tall or fragile plants.',
      tips: ['Move pots indoors or to a covered area', 'Tie up tall plants', 'Skip watering completely'],
    },
    hi: {
      title: 'तूफान ⛈️',
      advice: 'तूफान आ रहा है! गमले में लगे पौधों को आश्रय में ले जाएं और लंबे या नाजुक पौधों को सुरक्षित करें।',
      tips: ['गमलों को घर के अंदर या ढके हुए क्षेत्र में ले जाएं', 'लंबे पौधों को बांधें', 'पानी देना पूरी तरह छोड़ें'],
    },
    te: {
      title: 'పెద్ద వర్షం ⛈️',
      advice: 'తుఫాను రాబోతోంది! కుండీ మొక్కలను ఆశ్రయానికి తరలించండి మరియు పొడవైన లేదా నాజుకైన మొక్కలను సురక్షితంగా ఉంచండి.',
      tips: ['కుండీలను లోపలికి లేదా కప్పిన ప్రాంతానికి తరలించండి', 'పొడవైన మొక్కలను కట్టండి', 'నీరు పోయడం పూర్తిగా మానుకోండి'],
    },
  },
  Snow: {
    en: {
      title: 'Snow ❄️',
      advice: 'Freezing temperatures! Bring tropical plants indoors and protect roots with mulch.',
      tips: ['Move tropical plants indoors', 'Reduce watering significantly', 'Add mulch around root zones'],
    },
    hi: {
      title: 'बर्फबारी ❄️',
      advice: 'जमा देने वाले तापमान! उष्णकटिबंधीय पौधों को घर के अंदर लाएं और गीली घास से जड़ों की रक्षा करें।',
      tips: ['उष्णकटिबंधीय पौधों को घर के अंदर ले जाएं', 'पानी देना काफी कम करें', 'जड़ क्षेत्रों के आसपास गीली घास डालें'],
    },
    te: {
      title: 'మంచు ❄️',
      advice: 'గడ్డకట్టే ఉష్ణోగ్రతలు! ఉష్ణమండల మొక్కలను లోపలికి తీసుకొని వేర్లను గడ్డితో కప్పండి.',
      tips: ['ఉష్ణమండల మొక్కలను లోపలికి తీసుకెళ్ళండి', 'నీరు పోయడం గణనీయంగా తగ్గించండి', 'వేరు ప్రాంతాల చుట్టూ గడ్డి కప్పండి'],
    },
  },
};

const DEFAULT_ADVICE = {
  en: { title: 'Check Outside 🌿', advice: 'Check current conditions and water plants accordingly.', tips: ['Monitor soil moisture', 'Adjust watering as needed'] },
  hi: { title: 'बाहर जांचें 🌿', advice: 'वर्तमान स्थिति जांचें और उसके अनुसार पौधों को पानी दें।', tips: ['मिट्टी की नमी की निगरानी करें', 'जरूरत के अनुसार पानी देना समायोजित करें'] },
  te: { title: 'బయటికి చూడండి 🌿', advice: 'ప్రస్తుత పరిస్థితులను తనిఖీ చేసి మొక్కలకు తదనుగుణంగా నీరు పోయండి.', tips: ['మట్టి తేమ పర్యవేక్షించండి', 'అవసరానుసారం నీరు పోయడం సర్దుబాటు చేయండి'] },
};

const getWeatherAdvice = (weatherData, lang = 'en') => {
  const condition = weatherData.weather?.[0]?.main || 'Clear';
  const adviceSet = ADVICE_MAP[condition] || DEFAULT_ADVICE;
  return adviceSet[lang] || adviceSet.en;
};

module.exports = { getWeatherAdvice };
