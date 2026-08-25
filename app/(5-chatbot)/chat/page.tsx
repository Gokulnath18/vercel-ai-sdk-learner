'use client';
 
import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
} from '@/components/ai-elements/conversation';
import { Message, MessageContent, MessageResponse } from '@/components/ai-elements/message';
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit
} from '@/components/ai-elements/prompt-input';
import {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput
} from '@/components/ai-elements/tool';
import Weather, { type WeatherData } from './weather';
 
export default function Chat() {
  const [input, setInput] = useState('');
 
  // TODO: Initialize useChat hook
  const { messages, sendMessage, status } = useChat();

  const isLoading = status === 'streaming' || status === 'submitted';
 
  return (
    <div className="flex flex-col h-screen">
      {/* TODO: Display messages here */}
      <Conversation className="flex-1">
        <ConversationContent>
          {messages.length === 0 ? (
            <ConversationEmptyState>
              <p className="text-sm text-muted-foreground">
                Start a conversation by typing a message below.
              </p>
            </ConversationEmptyState>
          ) : (
            messages.map(message => (
              <Message key={message.id} from={message.role}>
                <MessageContent>
                  {message.role === 'assistant' ? (
                    message.parts?.map((part, i) => {
                      switch(part.type) {
                        case 'text':
                          return (
                            <MessageResponse key={`${message.id}-${i}`}>
                              {part.text}
                            </MessageResponse>
                          );
                        case 'tool-getWeather':// Tool parts are named "tool-TOOLNAME"
                          if (part.state === "output-available" && part.output) {
                            return (
                              <Weather
                                key={part.toolCallId || `${message.id}-${i}`}
                                weatherData={part.output as WeatherData}
                              />
                            );
                          }
                          return (
                            <Tool key={part.toolCallId || `${message.id}-${i}`}>
                              <ToolHeader type={part.type} state={part.state} />
                              <ToolContent>
                                <ToolInput input={part.input} />
                                <ToolOutput
                                  output={JSON.stringify(part.output, null, 2)}
                                  errorText={part.errorText}
                                />
                              </ToolContent>
                            </Tool>
                          );
                        default:
                          return null; // Ignore other part types for now
                      }
                    })
                  ) : (
                    message.parts?.map(part => part.type === 'text' && part.text)
                  )}
                </MessageContent>
              </Message>
            ))
          )}
        </ConversationContent>
      </Conversation>
 
      {/* TODO: Add input form here */}
      <div className="border-t p-4">
        <PromptInput
          onSubmit={(message, event) => {
            event.preventDefault();
            if (message.text) {
              sendMessage({ text: message.text });
              setInput("");
            }
          }}
          className="max-w-3xl mx-auto flex gap-2 items-end"
        >
          <PromptInputTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
            rows={1}
            className="flex-1"
          />
          <PromptInputSubmit disabled={isLoading} />
        </PromptInput>
      </div>
    </div>
  );
}