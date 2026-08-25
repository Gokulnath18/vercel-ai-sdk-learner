import dotenvFlow from "dotenv-flow";
dotenvFlow.config();
import { generateText, Output } from "ai";
import { z } from "zod";

// Example: Smart form filling from natural language
async function smartFormFill(userInput: string) {
  console.log("\n🤖 Invisible AI: Smart Form Filling\n");
  console.log(`User types: "${userInput}"\n`);

  const calendarSchema = z.object({
    eventTitle: z.string().describe("The title or subject of the event"),
    date: z.string().describe("The date of the event"),
    time: z.string().nullable().describe("The time of the event"),
    duration: z.string().nullable().describe("The duration of the event"),
    location: z.string().nullable().describe("The location of the event"),
    attendees: z.array(z.string()).nullable().describe("The attendees of the event"),
    notes: z.string().nullable().describe("Additional notes or details about the event"),
  });

  const { output } = await generateText({
    model: 'openai/gpt-5-mini',
    prompt: `Parse the following user input and extract structured calendar event details:\n"${userInput}"`,
    output: Output.object({ schema: calendarSchema }),
  });

  console.log("Extracted structured data:", JSON.stringify(output, null, 2));

  // Display as if it's a form being auto-filled
  console.log('✨ AI automatically fills your form:\n');
  console.log(`📅 Event: ${output.eventTitle}`);
  console.log(`📆 Date: ${output.date}`);
  if (output.time) console.log(`⏰ Time: ${output.time}`);
  if (output.location) console.log(`📍 Location: ${output.location}`);
  if (output.attendees) console.log(`👥 Attendees: ${output.attendees.join(', ')}`);
  if (output.notes) console.log(`📝 Notes: ${output.notes}`);
  
  console.log('\n✅ Form ready to save - no manual input needed!');

  // TODO: Create a Zod schema for calendar event details
  // Include fields like: eventTitle, date, time, duration, location, attendees, notes

  // TODO: Use generateText with Output.object() to extract structured data from userInput
  // The AI should parse the natural language and fill the form fields

  // TODO: Display the extracted data in a user-friendly way
  // Show how this saves the user time and effort
}

// Example: Smart email categorization
async function smartEmailTriage(emailSubject: string, emailPreview: string) {
  console.log("\n📧 Invisible AI: Email Smart Triage\n");

  const emailSchema = z.object({
    category: z.enum(['urgent', 'action-required', 'fyi', 'spam', 'newsletter']).describe('The category of the email'),
    priority: z.enum(['high', 'medium', 'low']).describe('The priority level of the email'),
    suggestedFolder: z.string().nullable().describe('The suggested folder for the email'),
    requiresResponse: z.boolean().describe('Whether the email requires a response'),
    estimatedResponseTime: z.string().nullable().describe('The estimated response time for the email'),
  });

  const { output } = await generateText({
    model: 'openai/gpt-5-mini',
    prompt: `Analyze the following email and categorize it based on its subject and preview:\nSubject: ${emailSubject}\nPreview: ${emailPreview}`,
    output: Output.object({ schema: emailSchema }),
  });

  console.log("Email triage results:", JSON.stringify(output, null, 2));

  console.log('✨ AI automatically fills your form:\n');
  console.log(`📅 Event: ${output.category}`);
  console.log(`📆 Date: ${output.priority}`);
  if (output.suggestedFolder) console.log(`Folder: ${output.suggestedFolder}`);
  console.log(`${output.requiresResponse ? 'Requires Response' : 'No Response Needed'}`);
  // if (output.requiresResponse) console.log(`📍 Location: ${output.requiresResponse}`);
  if (output.estimatedResponseTime) console.log(`👥 Estimated Response Time: ${output.estimatedResponseTime}`);

  // TODO: Create a Zod schema for email triage
  // Include: category (urgent/action-required/fyi/spam/newsletter)
  //          priority (high/medium/low)
  //          suggestedFolder, requiresResponse, estimatedResponseTime

  // TODO: Use generateText with Output.object() to analyze and categorize the email

  // TODO: Display the triage results
  // Show how email gets automatically organized
}

async function runExamples() {
  // Smart form example
  await smartFormFill(
    "Coffee with John next Tuesday at 2pm at Starbucks on Market St, discuss Q4 roadmap",
  );

  console.log("\n" + "=".repeat(60));

  // Email triage example
  await smartEmailTriage(
    "Re: Q4 Budget Approval Needed by EOD",
    "Hi team, I need your approval on the attached Q4 budget proposal by end of day today. Please review the highlighted sections...",
  );
}

runExamples().catch(console.error);
