/**
 * Keyword-based chatbot response engine.
 * Maps keywords to responses in all 3 languages.
 */

const responses = [
  {
    keywords: ['yellow', 'yellowing', 'yellow leaves', 'पीली', 'पीली पत्तियां', 'పసుపు', 'పసుపు ఆకులు'],
    en: '🌿 Yellow leaves usually indicate **overwatering**. Let the soil dry out between watering sessions. Check for root rot and ensure proper drainage.',
    hi: '🌿 पीली पत्तियां आमतौर पर **अधिक पानी** का संकेत देती हैं। पानी देने के बीच मिट्टी को सूखने दें। जड़ सड़न की जांच करें और उचित जल निकासी सुनिश्चित करें।',
    te: '🌿 పసుపు ఆకులు సాధారణంగా **అతిగా నీరు పోయడం** సూచిస్తాయి. నీరు పోసే సెషన్ల మధ్య మట్టి ఆరిపోనివ్వండి. వేరు కుళ్ళును తనిఖీ చేసి సరైన ప్రవాహం నిర్ధారించండి.',
  },
  {
    keywords: ['water', 'watering', 'how much water', 'पानी', 'सिंचाई', 'నీరు', 'నీటిపారుదల'],
    en: '💧 Water your plant when the top 1-2 inches of soil feel dry. Most plants prefer deep, infrequent watering rather than shallow, frequent watering.',
    hi: '💧 जब मिट्टी की ऊपरी 1-2 इंच परत सूखी महसूस हो तब अपने पौधे को पानी दें। अधिकांश पौधे उथले, बार-बार पानी देने की बजाय गहरे, कम-बार पानी देना पसंद करते हैं।',
    te: '💧 మట్టి పై 1-2 అంగుళాలు పొడిగా అనిపించినప్పుడు మొక్కకు నీరు పోయండి. చాలా మొక్కలు నిరంతరం నీరు పోయడం కంటే అప్పుడప్పుడూ లోతుగా నీరు పోయడం ఇష్టపడతాయి.',
  },
  {
    keywords: ['root rot', 'roots', 'जड़ सड़न', 'जड़', 'వేరు కుళ్ళు', 'వేర్లు'],
    en: '🪴 Root rot is caused by overwatering. Signs: wilting, yellow leaves, black mushy roots. Fix: remove plant, trim rotten roots, repot in fresh well-draining soil, reduce watering.',
    hi: '🪴 जड़ सड़न अधिक पानी के कारण होती है। लक्षण: मुरझाना, पीली पत्तियां, काली मुलायम जड़ें। उपाय: पौधा निकालें, सड़ी जड़ें काटें, ताजी अच्छी जल निकासी मिट्टी में दोबारा लगाएं, पानी कम करें।',
    te: '🪴 వేరు కుళ్ళు అతిగా నీరు పోయడం వల్ల వస్తుంది. లక్షణాలు: వాడిపోవడం, పసుపు ఆకులు, నల్లని మెత్తని వేర్లు. పరిష్కారం: మొక్కను తీయండి, కుళ్ళిన వేర్లు కత్తిరించండి, తాజా నీరు వెళ్ళే మట్టిలో నాటండి, నీరు తగ్గించండి.',
  },
  {
    keywords: ['sunlight', 'sun', 'light', 'shade', 'धूप', 'छाया', 'सूरज', 'సూర్యకాంతి', 'నీడ', 'వెలుతురు'],
    en: '☀️ Most plants need 6-8 hours of indirect sunlight daily. Signs of too much sun: scorched leaves. Signs of too little: leggy growth, pale leaves. Rotate your plant weekly for even growth.',
    hi: '☀️ अधिकांश पौधों को प्रतिदिन 6-8 घंटे अप्रत्यक्ष धूप चाहिए। बहुत अधिक धूप के संकेत: झुलसी पत्तियां। बहुत कम के संकेत: लंबे तने, पीली पत्तियां। समान विकास के लिए साप्ताहिक अपने पौधे को घुमाएं।',
    te: '☀️ చాలా మొక్కలకు రోజుకు 6-8 గంటలు పరోక్ష సూర్యకాంతి అవసరం. అధిక సూర్యకాంతి సంకేతాలు: కాలిన ఆకులు. తక్కువ సంకేతాలు: సన్నని పొడవైన మొగ్గలు, లేత ఆకులు. సమాన వృద్ధి కోసం వారానికి ఒకసారి మొక్కను తిప్పండి.',
  },
  {
    keywords: ['fertilize', 'fertilizer', 'feed', 'nutrients', 'खाद', 'उर्वरक', 'ఎరువు', 'పోషకాలు'],
    en: '🌱 Fertilize during growing season (spring-summer) every 2-4 weeks. Use a balanced NPK fertilizer. Reduce or stop fertilizing in winter when plants are dormant.',
    hi: '🌱 बढ़ते मौसम (वसंत-गर्मी) के दौरान हर 2-4 सप्ताह में खाद डालें। संतुलित NPK उर्वरक का उपयोग करें। सर्दियों में जब पौधे सुप्त होते हैं तो खाद देना कम करें या बंद करें।',
    te: '🌱 పెరుగుతున్న సీజన్‌లో (వసంతం-వేసవి) ప్రతి 2-4 వారాలకు ఎరువు వేయండి. సమతుల్య NPK ఎరువు వాడండి. మొక్కలు నిద్రపోయే శీతాకాలంలో ఎరువు తగ్గించండి లేదా ఆపండి.',
  },
  {
    keywords: ['repot', 'pot', 'soil', 'दोबारा लगाएं', 'गमला', 'మట్టి', 'కుండీ', 'నాటు'],
    en: '🪴 Repot when roots start coming out of drainage holes or the plant looks top-heavy. Spring is the best time. Use fresh potting mix and a pot 1-2 inches larger than the current one.',
    hi: '🪴 जब जड़ें जल निकासी छेदों से बाहर आने लगें या पौधा ऊपर से भारी दिखे तो दोबारा लगाएं। वसंत सबसे अच्छा समय है। ताजा पॉटिंग मिश्रण और वर्तमान गमले से 1-2 इंच बड़े गमले का उपयोग करें।',
    te: '🪴 వేర్లు ప్రవాహ రంధ్రాల నుండి బయటికి రాసాగినప్పుడు లేదా మొక్క పైభాగంలో భారంగా కనిపించినప్పుడు మళ్ళీ నాటండి. వసంతకాలం అత్యుత్తమ సమయం. తాజా పాటింగ్ మిక్స్ మరియు ప్రస్తుతం కంటే 1-2 అంగుళాలు పెద్ద కుండీ వాడండి.',
  },
  {
    keywords: ['pest', 'insects', 'bugs', 'aphids', 'कीट', 'कीड़े', 'చీడపీడలు', 'పురుగులు'],
    en: '🐛 Common pests: aphids, spider mites, mealybugs. Treatment: spray with neem oil mixed with water and a drop of dish soap. Isolate affected plants to prevent spread.',
    hi: '🐛 सामान्य कीट: एफिड्स, स्पाइडर माइट्स, मीलीबग्स। उपचार: पानी और एक बूंद डिश साबुन के साथ नीम तेल का स्प्रे करें। फैलाव रोकने के लिए प्रभावित पौधों को अलग करें।',
    te: '🐛 సాధారణ చీడలు: ఆఫిడ్లు, స్పైడర్ మైట్లు, మీలీబగ్లు. చికిత్స: నీటిలో వేప నూనె మరియు డిష్ సోప్ చుక్క కలిపి స్ప్రే చేయండి. వ్యాప్తి నిరోధించడానికి ప్రభావిత మొక్కలను వేరు చేయండి.',
  },
  {
    keywords: ['brown', 'brown tips', 'dry', 'भूरा', 'सूखा', 'గోధుమ రంగు', 'పొడి'],
    en: '🍂 Brown leaf tips often indicate low humidity or underwatering. Try: misting leaves regularly, placing a tray of water near the plant, or using a humidifier. Check watering frequency.',
    hi: '🍂 भूरे पत्ती के किनारे अक्सर कम आर्द्रता या कम पानी का संकेत देते हैं। कोशिश करें: नियमित रूप से पत्तियों पर धुंध लगाएं, पौधे के पास पानी की ट्रे रखें, या ह्यूमिडिफायर का उपयोग करें।',
    te: '🍂 గోధుమ రంగు ఆకు కొనలు తరచుగా తక్కువ తేమ లేదా తక్కువ నీరు పోయడం సూచిస్తాయి. ప్రయత్నించండి: ఆకులపై క్రమం తప్పకుండా చిలకరించండి, మొక్క దగ్గర నీటి ట్రే ఉంచండి, లేదా హ్యుమిడిఫైర్ వాడండి.',
  },
];

const defaultResponses = {
  en: "🌿 I'm not sure about that specific question. Try asking about: watering, yellow leaves, root rot, sunlight, fertilizing, pests, or repotting. I'm here to help your plants thrive!",
  hi: '🌿 मुझे उस विशिष्ट प्रश्न के बारे में जानकारी नहीं है। इन विषयों के बारे में पूछने का प्रयास करें: पानी देना, पीली पत्तियां, जड़ सड़न, धूप, उर्वरक, कीट, या दोबारा लगाना।',
  te: '🌿 నాకు ఆ నిర్దిష్ట ప్రశ్న గురించి తెలియదు. ఇవి అడగడానికి ప్రయత్నించండి: నీటిపారుదల, పసుపు ఆకులు, వేరు కుళ్ళు, సూర్యకాంతి, ఎరువు, చీడపీడలు, లేదా మళ్ళీ నాటడం.',
};

export const getChatbotResponse = (message, lang = 'en') => {
  const lower = message.toLowerCase();

  for (const item of responses) {
    if (item.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      return item[lang] || item.en;
    }
  }

  return defaultResponses[lang] || defaultResponses.en;
};
