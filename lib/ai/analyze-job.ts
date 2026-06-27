import { groq } from "./groq";

export async function analyzeJob(description: string) {
    const res = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
            {
                role: "system",
                content: `
You extract structured job data.
Return ONLY valid JSON.

Fields:
- title
- company
- location
- remote (boolean)
- tags (array)
- seniority (junior | mid | senior)
- category
- summary
        `.trim(),
            },
            {
                role: "user",
                content: description,
            },
        ],
        response_format: { type: "json_object" },
    });

    return JSON.parse(res.choices[0].message.content || "{}");
}