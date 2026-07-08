import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import { isHumanMessage } from "@/lib/stream";
import { Message as LCMessage } from "@langchain/core/messages";
import { memo } from "react";
interface ConversationProps {
  messages: LCMessage[];
}
export const Conversation = memo(({ messages }: ConversationProps) => {
  return (
    <div className="flex flex-col p-5 w-full gap-6 py-12">
      {messages.map((msg) => {
        const isHuman = isHumanMessage(msg);
        return (
          <Message align={isHuman ? "end" : "start"} key={msg.id}>
            <MessageContent>
              <Bubble variant={isHuman ? "default" : "muted"}>
                <BubbleContent>{msg.content as string}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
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
