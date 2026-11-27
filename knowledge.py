"""Small, explicitly illustrative offline knowledge snippets."""

DEMO_WEATHER = [
    {"district": "Guntur", "condition": "Partly cloudy", "temperature_c": 31,
     "rain_chance_percent": 30, "status": "SIMULATED"},
    {"district": "Warangal", "condition": "Warm and humid", "temperature_c": 32,
     "rain_chance_percent": 20, "status": "SIMULATED"},
]
DEMO_MARKET = [
    {"market": "Guntur", "commodity": "Chilli", "price_per_quintal_inr": 18000,
     "status": "SIMULATED — verify at the mandi before trading"},
    {"market": "Warangal", "commodity": "Cotton", "price_per_quintal_inr": 6900,
     "status": "SIMULATED — verify at the mandi before trading"},
]
DEMO_SCHEMES = [
    {"name": "PM-KISAN", "summary": "Illustrative reminder to check current eligibility and status on the official portal.",
     "status": "VERIFY OFFICIALLY"},
    {"name": "State agriculture support", "summary": "State and district programmes can change; contact the local Agriculture Office.",
     "status": "VERIFY OFFICIALLY"},
]
CATEGORIES = {
    "crop_health": ["ఆకులపై మచ్చలు", "ఆకులు పసుపు రంగులోకి మారడం", "spots on leaves", "yellow leaves", "పురుగు"],
    "irrigation": ["నీరు", "సాగునీరు", "irrigation", "watering"],
    "fertilizer": ["ఎరువు", "fertilizer", "పోషకాలు"],
    "weather": ["వాతావరణం", "weather", "వర్షం", "rain"],
    "schemes": ["పథకం", "scheme", "పీఎం కిసాన్"],
    "market": ["ధర", "మార్కెట్", "mandi", "price"],
    "crop_advice": ["ఏ పంట", "పంట సలహా", "which crop", "crop recommendation"],
}

def classify_question(question: str) -> str:
    q = question.lower()
    for category, terms in CATEGORIES.items():
        if any(term.lower() in q for term in terms):
            return category
    return "general"

def build_answer(question: str, language: str = "te") -> dict:
    category = classify_question(question)
    followups = {
        "crop_health": ["ఏ పంట? (వరి / పత్తి / మిరప)", "ఎన్ని రోజుల పంట?", "మచ్చలు మొదట ఎప్పుడు కనిపించాయి?"],
        "irrigation": ["ఏ పంట మరియు నేల రకం?", "చివరిసారి ఎప్పుడు నీరు పెట్టారు?"],
        "fertilizer": ["ఏ పంట, ఎన్ని రోజుల వయస్సు?", "మట్టి పరీక్ష ఫలితం ఉందా?"],
        "weather": ["మీ జిల్లా మరియు మండలం ఏమిటి?"],
        "schemes": ["మీరు ఏ రాష్ట్రం మరియు జిల్లాలో ఉన్నారు?"],
        "market": ["ఏ పంట మరియు ఏ మార్కెట్?"],
        "crop_advice": ["మీ జిల్లా, నేల రకం, నీటి లభ్యత ఏమిటి?"],
        "general": ["ఏ పంట గురించి అడుగుతున్నారు?", "మీ జిల్లా మరియు పంట దశ ఏమిటి?"],
    }
    if language == "en":
        answer = (
            "I can help you narrow this down, but I need a little field context first. "
            "Please share the crop, district, crop age and visible symptoms. This demo "
            "does not verify live conditions or provide a confirmed diagnosis. For severe "
            "or spreading damage, contact your local Agriculture Officer or KVK."
        )
    else:
        answer = (
            "మీకు సరైన సలహా ఇవ్వడానికి కొంత సమాచారం కావాలి. పంట పేరు, జిల్లా, "
            "పంట వయస్సు, కనిపిస్తున్న లక్షణాలు చెప్పండి. ఈ నమూనా యాప్ ప్రత్యక్ష "
            "వాతావరణం లేదా ఖచ్చితమైన వ్యాధి నిర్ధారణ చేయదు. సమస్య ఎక్కువగా ఉంటే "
            "స్థానిక వ్యవసాయ అధికారి లేదా కృషి విజ్ఞాన కేంద్రాన్ని సంప్రదించండి."
        )
    return {
        "category": category,
        "answer": answer,
        "followups": followups[category],
        "simulated": True,
        "safety_note": "Do not apply pesticide or fertilizer based only on this demo response."
    }
