import { post } from "../network/module";

// Send entire conversation context in payload. This function will return informed response.
export async function callClaudeAPI(messagesArray: object) {
  try {
    const response = await post(
      "https://api.anthropic.com/v1/messages",
      {
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: messagesArray,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key":
            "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",
          "anthropic-version": "2023-06-01",
        },
      }
    );
    return response?.data?.content?.[0]?.text;
  } catch (err: any) {
    return err.message;
  }
}

// const response = await callClaudeAPI([
//   {
//     role: "user",
//     content:
//       "What should I search for to find the latest developments in renewable energy?",
//   },
// ]);
