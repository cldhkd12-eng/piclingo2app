export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key is missing in Environment Variables' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const text = body.text;
    const targetLangName = body.targetLang || '영어';

    if (!text) {
      return new Response(JSON.stringify({ error: 'Text is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Map target language name to Google Translate ISO code
    const langMap = {
      '영어': 'en',
      '일본어': 'ja',
      '중국어(간체)': 'zh-CN',
      '중국어(번체)': 'zh-TW',
      '스페인어': 'es',
      '프랑스어': 'fr',
      '독일어': 'de',
      '베트남어': 'vi',
      '태국어': 'th',
      '이탈리아어': 'it'
    };
    const tlCode = langMap[targetLangName] || 'en';

    const prompt = `Translate this Korean phrase to natural conversational ${targetLangName} a traveler would say. Reply with ONLY the translated text, no quotes.\n\n${text}`;

    const modelsToTry = [
      'gemini-2.0-flash-exp',
      'gemini-1.5-flash-8b',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'gemini-1.0-pro',
      'gemini-2.5-flash'
    ];

    let finalResponse = null;
    let lastError = '';

    for (const model of modelsToTry) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey.trim()}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        })
      });

      if (response.ok) {
        finalResponse = response;
        break; // Success!
      } else {
        lastError = await response.text();
        console.error(`Model ${model} failed:`, lastError);
      }
    }

    if (finalResponse && finalResponse.ok) {
      const data = await finalResponse.json();
      const translatedText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      return new Response(JSON.stringify({ translatedText }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // ULTIMATE FALLBACK: Google Translate Free Endpoint (GTX)
    // If Gemini API is completely exhausted or unavailable, use this unlimited free endpoint
    console.warn("All Gemini models failed, falling back to Google Translate GTX...");
    const gtxUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ko&tl=${tlCode}&dt=t&q=${encodeURIComponent(text)}`;
    const gtxResponse = await fetch(gtxUrl);
    
    if (gtxResponse.ok) {
      const gtxData = await gtxResponse.json();
      let translatedText = '';
      if (gtxData && gtxData[0]) {
        for (let i = 0; i < gtxData[0].length; i++) {
          if (gtxData[0][i][0]) translatedText += gtxData[0][i][0];
        }
      }
      return new Response(JSON.stringify({ translatedText }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Failed to fetch from Gemini API and Fallback API. Last error: ' + lastError }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in translate edge function:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
