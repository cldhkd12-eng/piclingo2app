import { GoogleGenAI, Type } from "@google/genai";

// 1. Gemini API 초기화 (환경변수에 GEMINI_API_KEY가 등록되어 있어야 합니다)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * 카메라로 캡처한 이미지(Base64)를 받아 한국어로 즉시 번역하는 함수
 * @param {string} base64Image - 'data:image/jpeg;base64,...'에서 앞부분을 제외한 순수 base64 문자열
 */
export async function translateCameraImage(base64Image) {
  try {
    const response = await ai.models.generateContent({
      // 이미지 처리 속도가 빠르고 효율적인 2.5-flash 모델 사용
      model: 'gemini-2.5-flash', 
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image 
          }
        },
        // 유저 요청 프롬프트
        "Translate all foreign text visible in this image into natural Korean for a traveler."
      ],
      config: {
        // AI의 페르소나 및 핵심 지침 설정
        systemInstruction: "You are 'PicLingo', a professional AI travel translator. Analyze the image, detect foreign text, and translate it into Korean.",
        
        // 반환 타입을 엄격하게 JSON으로 고정
        responseMimeType: "application/json",
        
        // 프론트엔드에서 바로 쓸 수 있도록 데이터 구조(Schema) 강제 정의
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            original_language: { 
              type: Type.STRING, 
              description: "Detected source language (e.g., Japanese, English)" 
            },
            translated_texts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING, description: "Original text from the image" },
                  translated: { type: Type.STRING, description: "Naturally translated Korean text" }
                },
                required: ["original", "translated"]
              }
            }
          },
          required: ["original_language", "translated_texts"]
        }
      }
    });

    // 안전하게 파싱된 JSON 객체 반환 (프론트에서 바로 map 돌려서 UI에 뿌려주면 됩니다)
    return JSON.parse(response.text);

  } catch (error) {
    console.error("PicLingo Translation Error:", error);
    return { error: "이미지 번역 중 오류가 발생했습니다." };
  }
}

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
    const image = body.image;
    if (!image) {
      return new Response(JSON.stringify({ error: 'Image data is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // data URI 접두사(예: data:image/jpeg;base64,)가 붙어있는 경우 제거하여 순수 base64 문자열 추출
    const base64Image = image.replace(/^data:image\/\w+;base64,/, "");

    const translationResult = await translateCameraImage(base64Image);

    if (translationResult.error) {
      return new Response(JSON.stringify({ error: translationResult.error }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 기존 프론트엔드 컴포넌트와의 호환성을 유지하기 위해 기존 스키마 구조로 맵핑합니다.
    const items = (translationResult.translated_texts || []).map((item, idx) => ({
      original: item.original,
      ko: item.translated,
      price: '',
      top: 15 + (idx * 15) % 70, // 렌더링 위치 분산을 위한 간이 배치 설정
      left: 20 + (idx * 25) % 60
    }));

    return new Response(JSON.stringify(items), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in translate-image function:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
