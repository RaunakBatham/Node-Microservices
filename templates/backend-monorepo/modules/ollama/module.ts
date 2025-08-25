import ollama, { Message } from "ollama";

// Send entire conversation context in payload. This function will return informed response.
export async function callOllamaModel(messagesArray: Message[]) {
  try {
    const response = await ollama.chat({
      model: "llama3.2",
      messages: messagesArray,
    });
    console.log(response.message.content);
    return response.message.content;
  } catch (err: any) {
    return err.message;
  }
}

// const response = await callOllamaModel([
//   {
//     role: "user",
//     content: "Why is the sky blue? return the response in html format",
//   },
// ]);
