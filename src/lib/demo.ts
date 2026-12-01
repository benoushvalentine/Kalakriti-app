// Prepared examples for a repeatable, explicitly labelled prototype demonstration.
export const DEMO_PHRASES = [
  ["Can we keep the motif border slightly wider?", "क्या हम डिज़ाइन का किनारा थोड़ा चौड़ा रख सकते हैं?", "வடிவத்தின் ஓரத்தைச் சற்று அகலமாக வைக்கலாமா?"],
  ["Please share an update when handcrafting begins.", "कृपया हस्तकला का काम शुरू होने पर जानकारी दें।", "கைவினைப் பணி தொடங்கும்போது தகவல் தெரிவிக்கவும்."],
  ["Thank you! Looking forward to this heirloom piece.", "धन्यवाद! इस खास हस्तनिर्मित वस्तु का इंतज़ार है।", "நன்றி! இந்தச் சிறப்பான கைவினைப் பொருளை ஆவலுடன் எதிர்பார்க்கிறேன்."],
  ["Raw fabric is dyed and ready on the loom.", "कपड़े की रंगाई हो गई है और वह करघे पर तैयार है।", "துணிக்குச் சாயமிட்டு தறியில் தயாராக உள்ளது."],
  ["Handcrafting is halfway complete and looking sharp.", "हस्तकला का काम आधा पूरा हो गया है और सुंदर लग रहा है।", "கைவினைப் பணி பாதி முடிந்து அழகாக உள்ளது."],
  ["Your garment is ready for final finishing and dispatch.", "आपका परिधान अंतिम सजावट और भेजने के लिए तैयार है।", "உங்கள் ஆடை இறுதிப் பணிகளுக்கும் அனுப்புவதற்கும் தயாராக உள்ளது."],
  ["Hello! Can you hand-paint or embroider a small motif on this piece?", "नमस्ते! क्या आप इस पर छोटा चित्र या कढ़ाई कर सकते हैं?", "வணக்கம்! இதில் சிறிய ஓவியம் அல்லது பூவேலை செய்ய முடியுமா?"],
  ["I want to customize an earring and matching necklace with this regional art.", "मैं इस क्षेत्रीय कला से झुमके और मेल खाता हार बनवाना चाहती हूँ।", "இந்த வட்டாரக் கலையில் காதணியும் அதற்கேற்ற மாலையும் செய்ய விரும்புகிறேன்."],
  ["Please keep the design neat on my denim pockets and hem.", "कृपया मेरी डेनिम की जेबों और किनारे पर डिज़ाइन साफ़ रखें।", "என் டெனிம் பைகளிலும் ஓரத்திலும் வடிவத்தை நேர்த்தியாக வைக்கவும்."],
  ["How many days will crafting and shipping take?", "बनाने और भेजने में कितने दिन लगेंगे?", "செய்வதற்கும் அனுப்புவதற்கும் எத்தனை நாட்கள் ஆகும்?"],
  ["Namaste! I have received your custom design and started preparing the piece.", "नमस्ते! आपका डिज़ाइन मिल गया है और मैंने तैयारी शुरू कर दी है।", "வணக்கம்! உங்கள் வடிவம் கிடைத்தது; தயாரிப்பைத் தொடங்கிவிட்டேன்."],
  ["Your custom artwork is halfway complete and looks crisp and vibrant.", "आपकी कलाकृति आधी तैयार है और सुंदर व रंगीन दिख रही है।", "உங்கள் கலைப்பணி பாதி முடிந்து தெளிவாகவும் வண்ணமயமாகவும் உள்ளது."],
  ["Your handcrafted piece is finished and ready for shipping tomorrow.", "आपकी हस्तनिर्मित वस्तु तैयार है और कल भेज दी जाएगी।", "உங்கள் கைவினைப் பொருள் முடிந்துவிட்டது; நாளை அனுப்பத் தயாராக உள்ளது."],
  ["Thank you for supporting rural artisans directly without middlemen.", "ग्रामीण कारीगरों को सीधे सहयोग देने के लिए धन्यवाद।", "கிராமப்புறக் கைவினைஞர்களை நேரடியாக ஆதரிப்பதற்கு நன்றி."],
];

export function preparedTranslations(text: string, source: string, targets: string[]) {
  const result: Record<string, string> = { [source]: text };
  const phrase = DEMO_PHRASES.find(row => row.includes(text.trim()));
  if (phrase) for (const language of targets) {
    const index = ["English", "Hindi", "Tamil"].indexOf(language);
    if (index >= 0) result[language] = phrase[index];
  }
  return result;
}

export function demoBrief(details: Record<string, string>) {
  return {
    stylingNote: `Pair ${details.fabricColorName || "the selected finish"} with ${details.artFormName} accents on your ${details.garmentType}. Keep the ${details.placement} arrangement balanced with the base piece.`,
    threadPalette: ["Antique gold", "Deep maroon", "Ivory"],
    artisanSpec: `Create a ${details.artFormName} inspired motif at ${details.placement} on the ${details.garmentType}. Confirm the motif dimensions and finish with the customer before crafting; use the selected base color.`,
    regionalSummary: "Prepared demo guidance — the artisan confirms the final technique and feasibility.",
    demo: true,
  };
}
