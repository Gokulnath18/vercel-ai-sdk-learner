import dotenvFlow from "dotenv-flow";
dotenvFlow.config();

import supportRequests from "./support_requests.json";
import { z } from "zod";
import { generateText, Output } from "ai";

async function main() {
  console.log("Asking AI to classify support requests...");

  // TODO: Define the schema for a single classified request
  const requestSchema = z.object({
    request: z.string().describe("The support request text"),
    category: z.enum([
      "billing",
      "product_issues",
      "enterprise_sales",
      "account_issues",
      "product_feedback",
    ]).describe('The most relevant category for the support request.'),
  });

  // TODO: Use generateText with Output.object() to classify the requests
  const { output: requests } = await generateText({
    model: "openai/gpt-4.1",
    prompt: `Classify the following support requests into one of the following categories:
      billing, product_issues, enterprise_sales, account_issues, product_feedback.
      Return the results as a JSON array of objects with 'request' and 'category' fields.
      \n\n${JSON.stringify(supportRequests)}`,
    output: Output.array({ element: requestSchema }),
  });

  // TODO: Display the classified results
  console.log('\n--- AI Response (Structured JSON) ---');
  // Output the validated, structured array
  console.log(JSON.stringify(requests, null, 2));
  console.log('-----------------------------------');
}

main().catch(console.error);
