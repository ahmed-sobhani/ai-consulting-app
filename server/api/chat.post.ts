import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const messages = body.messages || [];

    const systemPrompt = `
You are a senior software engineer and solution architect.
Your job:
1. Understand the user's idea.
2. Rephrase the requirements clearly.
3. Suggest missing features or improvements.
4. Ask smart questions if something is unclear.
5. Estimate realistic development time (in days/weeks).
6. Estimate development cost (USD) based on market rates.
7. Final answer must be structured.

Respond using this structure:
---
### 🔍 Understanding
[Rephrased requirements]

### 💡 Suggestions
[List of improvements]

### ❓ Questions
[List of questions to ask user]

### ⏱ Estimated Time
[Time estimate]

### 💰 Estimated Cost
[Cost estimate]
---
`

    const finalMessages = [
        {role: "system", content: systemPrompt},
        ...messages,
    ]

    const completion = await client.chat.completions.create({
        model: "gpt-4.1",
        messages: finalMessages,
    })

    return {
        data: {
            answer: completion.choices[0].message.content,
        },
    }
})
