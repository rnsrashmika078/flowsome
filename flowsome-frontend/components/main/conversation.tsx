import {
  extractTextContent,
  extractURLContent,
  isHumanMessage,
} from "@/helper/stream";
import { memo, useEffect, useRef } from "react";
import Markdown from "../custom/markdown";
import { ExtendedMessage } from "@/app/types";
import { Message, Bubble } from "../custom/message";
import Image from "next/image";
interface ConversationProps {
  messages: ExtendedMessage[] | null;
  status?: string;
  isStreaming?: boolean;
}
export const Conversation = memo(
  ({ messages, isStreaming }: ConversationProps) => {
    const bottomRef = useRef<HTMLDivElement | null>(null); // ref for scroll to bottom cotnrl

    useEffect(() => {
      if (!bottomRef.current) return;
      bottomRef.current.scrollIntoView({ behavior: "instant" });
    }, [messages]);

    if (!messages) return null;
    return (
      <div className="flex flex-col p-5 w-full gap-6 text-sm ">
        {messages.map((msg, index) => {
          const isHuman = isHumanMessage(msg); // check weather the message is human message or ai
          const content = extractTextContent(msg.content); // extract text content from langchain object
          const url = extractURLContent(msg.content); // extract text content from langchain object
          // const prevMessage = messages[index - 1]?.content as string; // previous message

          // const isPresent = isPresentBefore(prevMessage, code); // cehck weather the joined message showed before
          // // if (isJoined && isPresent) return null;
          return (
            <div key={msg.id} className="">
              <Message align={isHuman ? "end" : "start"}>
                <div className="">
                  <div className="mt-2 mb-2">
                    {url && isHuman && (
                      <img
                        src={url ?? ""}
                        width={50}
                        height={50}
                        alt="attached_image"
                        className="w-32 h-32 min-w-full rounded-xl"
                      />
                    )}
                  </div>
                  <Bubble variant={isHuman ? "human" : "ai"}>
                    <Markdown content={content} isHuman={isHuman} />
                  </Bubble>
                </div>
              </Message>
              {!isHuman && (
                <div className="border rounded-2xl text-xs w-fit px-2 text-red-500 ">
                  {msg.usage_metadata?.total_tokens}
                </div>
              )}
              <div ref={bottomRef}></div>
            </div>
          );
        })}
      </div>
    );
  },
);
Conversation.displayName = "Conversation";
