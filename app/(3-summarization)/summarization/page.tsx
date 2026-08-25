"use client";

import { MessageList } from "./message-list";
import { Button } from "@/components/ui/button";
import messages from "./messages.json";
import { useState } from "react";
import { generateSummary } from "./actions";
import { SummaryCard } from "@/components/ui/summaryCard";

// Define the expected type based on the action's return type
type Summary = Awaited<ReturnType<typeof generateSummary>>;

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);

  const buttonClickHandler = async () => {
    setLoading(true);
    setSummary(null); // Clear previous summary
    try {
      // Call the server action
      const generatedSummary = await generateSummary(messages);
      setSummary(generatedSummary);
    } catch (error) {
      // Handle potential errors:
      // - AI might fail schema validation (less likely with good prompts/schemas)
      // - Network issues or API timeouts (especially with very large inputs)
      console.error("Error generating summary:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl pt-8">
      <div className="flex space-x-4 items-center mb-2">
        <h3 className="font-bold">Comments</h3>
        <Button
          variant={"secondary"}
          disabled={loading}
          onClick={buttonClickHandler}
        >
          {loading ? "Summarizing..." : "Summarize"}
        </Button>
      </div>
      {summary && <SummaryCard {...summary} />}
      <MessageList messages={messages} />
    </main>
  );
}
