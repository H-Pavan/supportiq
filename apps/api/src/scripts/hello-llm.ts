import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from .env
const question = process.argv[2] ?? "What is a vector database?";

const msg = await client.messages.create({
  model: process.env.LLM_MODEL!,
  max_tokens: 300, // required in Claude's API: max length of the answer
  system:
    "Only answer questions about SupportIQ, a customer support tool. For anything else, politely say you cannot help.",
  messages: [{ role: "user", content: question }],
});

// Claude returns an array of content blocks; we take the text ones
const answer = msg.content
  .filter((b) => b.type === "text")
  .map((b) => b.text)
  .join("");

console.log("\nAnswer:\n", answer);
console.log("\nStop reason:", msg.stop_reason);
console.log("Token usage:", msg.usage);
