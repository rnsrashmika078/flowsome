import { isPresentBefore } from "@/helper/message";
import { extractTextContent, isHumanMessage } from "@/helper/stream";
import { Message as LCMessage } from "@langchain/core/messages";
import { memo, useEffect, useRef } from "react";
import ThreadSwitchMessage from "../custom/threads";
import Markdown from "../custom/markdown";
import { Message, Bubble } from "../custom/messages";
interface ConversationProps {
  messages: LCMessage[];
}
export const Conversation = memo(({ messages }: ConversationProps) => {
  const code = "user-rejoin"; // code for rejoin user

  const bottomRef = useRef<HTMLDivElement | null>(null); // ref for scroll to bottom cotnrl

  useEffect(() => {
    // this use effect is use to scroll down when new message arrtived
    if (!bottomRef.current) return;
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col p-5 w-full gap-6 py-12 ">
      {messages.map((msg, index) => {
        const isHuman = isHumanMessage(msg); // check weather the message is human message or ai
        const content = extractTextContent(msg.content); // extract text content from langchain object
        const prevMessage = messages[index - 1]?.content as string; // previous message
        const isJoined = messages[index].content // last messgae
          .toString()
          .startsWith(code);
        const isPresent = isPresentBefore(prevMessage, code); // cehck weather the joined message showed before
        if (isJoined && isPresent) return null;
        return (
          <div key={msg.id} className="w-full">
            {isJoined && isHuman && <ThreadSwitchMessage message={content} />}
            {!isJoined && (
              <Message align={isHuman ? "end" : "start"} className="w-full">
                <Bubble
                  variant={isHuman ? "default" : "outline"}
                  className={`${!isHuman ? "w-full" : "w-fit"}`}
                >
                  <Markdown content={content} isHuman={isHuman} />
                </Bubble>
              </Message>
            )}
            <div ref={bottomRef}></div>
          </div>
        );
      })}

      {/* <Message align="start">
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>It&apos;s 4:55 PM. On a Friday.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message> */}
      {/* <Marker role="status">
        <MarkerContent className="shimmer">
          <span className="font-medium">Oliver</span> is typing...
        </MarkerContent>
      </Marker> */}
    </div>
  );
});
Conversation.displayName = "Conversation";
/* <MessageAvatar>
          <Avatar>
            <AvatarImage src="/avatars/02.png" alt="@rabbit" />
            <AvatarFallback>R</AvatarFallback>
          </Avatar>
        </MessageAvatar> */
