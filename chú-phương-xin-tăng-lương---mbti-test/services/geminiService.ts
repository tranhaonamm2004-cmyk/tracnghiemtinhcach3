import { GoogleGenAI, Type } from "@google/genai";
import { MbtiResult } from "../types";

const getMbtiAnalysis = async (mbtiType: string): Promise<MbtiResult> => {
    // This check is for development and might not be needed in a deployed environment
    if (!process.env.API_KEY) {
        console.error("API_KEY is not set in environment variables.");
        throw new Error("API key is missing. Please set the API_KEY environment variable.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `Bạn là một chuyên gia tư vấn hướng nghiệp tận tâm và thấu hiểu. Dựa vào nhóm tính cách MBTI "${mbtiType}", hãy đưa ra những phân tích chi tiết và lời khuyên chân thành cho một người đang tìm kiếm định hướng sự nghiệp.

Hãy trình bày câu trả lời của bạn một cách ấm áp, gần gũi và chuyên nghiệp, như một người bạn đang trò chuyện và đưa ra lời khuyên, chứ không phải một cỗ máy. Tránh dùng các câu mệnh lệnh.
Ví dụ: Thay vì nói "Bạn phải làm X", hãy nói "Bạn có thể cân nhắc phát triển ở lĩnh vực X, nơi bạn có thể phát huy thế mạnh của mình".

Vui lòng trả lời dưới dạng JSON theo schema đã cung cấp.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        mbtiType: { type: Type.STRING, description: 'Loại MBTI, ví dụ: INFP' },
                        title: { type: Type.STRING, description: 'Một danh hiệu cho loại tính cách này, ví dụ: "Người Hòa Giải"' },
                        introduction: { type: Type.STRING, description: 'Một đoạn giới thiệu ấm áp và tổng quan về nhóm tính cách này.' },
                        careerStrengths: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: 'Danh sách các điểm mạnh chính trong sự nghiệp.'
                        },
                        recommendedCareers: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: 'Danh sách các ngành nghề phù hợp.'
                        },
                        skillsToDevelop: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: 'Các kỹ năng cần trau dồi để phát triển sự nghiệp.'
                        },
                        topCompanies: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING, description: 'Tên công ty' },
                                    field: { type: Type.STRING, description: 'Lĩnh vực hoạt động của công ty' }
                                },
                                required: ['name', 'field']
                            },
                            description: 'Top 5 công ty hàng đầu trong các lĩnh vực đề xuất đã tuyển dụng nhiều trong 6 tháng qua.'
                        },
                        famousPeople: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: 'Những người nổi tiếng có cùng nhóm tính cách.'
                        },
                        conclusion: { type: Type.STRING, description: 'Một lời kết luận động viên, khích lệ.' }
                    },
                    required: ['mbtiType', 'title', 'introduction', 'careerStrengths', 'recommendedCareers', 'skillsToDevelop', 'topCompanies', 'famousPeople', 'conclusion']
                },
            },
        });
        
        const jsonStr = response.text.trim();
        return JSON.parse(jsonStr) as MbtiResult;
    } catch (error) {
        console.error("Error fetching data from Gemini API:", error);
        throw new Error("Không thể nhận được phân tích từ AI. Vui lòng thử lại sau.");
    }
};

export { getMbtiAnalysis };
