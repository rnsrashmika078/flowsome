"use client";
import { memo, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  FetchStreamTransport,
  useStream,
} from "@langchain/langgraph-sdk/react";
import { Button } from "../ui/button";
import { Conversation } from "./conversation";
import { MdSwitchRight } from "react-icons/md";
import { ChatMessage, ExtendedMessage, FormField } from "@/app/types";
import { InputArea } from "../custom/inputarea";
import { useForm } from "react-hook-form";
import { Message as LCMessage } from "@langchain/core/messages";
import { useAppContext } from "@/app/context/appcontext";
import { code } from "@/data";
import DisplayError from "../ui/error";
const Preview = dynamic(() => import("@/components/main/preview"));

interface AgentState {
  messages: ChatMessage[];
}

const Chat = memo(() => {
  const [preview, setPreview] = useState<boolean>(false);
  const [messages, setMessages] = useState<LCMessage[]>([]);
  const { register, handleSubmit, reset } = useForm<FormField>();
  const [error, setError] = useState<string | null>(null);
  const { thread } = useAppContext();

  const transport = useMemo(() => {
    return new FetchStreamTransport({
      apiUrl: "http://localhost:8000/api/stream",
    });
  }, []);

  const stream = useStream<AgentState>({
    transport,
    onMetadataEvent(data) {
      console.log(data);
    },
    threadId: thread,
    onError: (err: unknown) => setError(err as string),
    assistantId: "agent_01",
    // @ts-expect-error: messages type mismatch ( ts error )
    initialValues: { messages: messages as ExtendedMessage[] },
  });

  // tailwind dynamic styles
  const convPreviewStyle = preview
    ? "flex-1 hidden md:block w-1/2 m-auto"
    : "w-full md:w-1/2 m-auto";

  const flexing =
    messages.length > 0 && !messages.at(-1)?.content.toString().startsWith(code)
      ? "justify-between"
      : "justify-center";

  const onSubmit = async (data: FormField) => {
    try {
      await stream.submit({
        messages: [{ type: "human", content: data.input }],
        threadId: thread,
      });
      reset();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "failed to send a message";
      setError(errorMessage);
    }
  };

  useEffect(() => {
    if (!thread) {
      setMessages([]);
      return;
    }

    async function loadThreadHistory() {
      try {
        const response = await fetch(
          `http://localhost:8000/api/threads/${thread}`,
        );
        console.log(response);
        if (response.ok) {
          const state = await response.json();
          if (state?.values) {
            console.log("messages", state.values);
            setMessages(state.values);
          }
        }
      } catch (err) {
        setError("Failed to load thread history");
      }
    }

    loadThreadHistory();
  }, [thread]);

  useEffect(() => {
    console.log("CLIENT", stream.client);
  }, [stream.client, thread]);

  console.log("STREAMING MESSAGES", stream.messages);
  return (
    <div className="flex w-full h-full custom-scrollbar p-2">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 p-2 z-50">
        <span className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
        <Button
          className={`md:hidden block`}
          onClick={() => {
            setPreview((prev) => !prev);
          }}
        >
          <MdSwitchRight
            className={`transition-all duration-300 ${preview ? "rotate-180" : "rotate-0"}`}
          />
        </Button>
      </div>
      {preview && (
        <div className="flex-1 md:flex-2">
          <Preview />
        </div>
      )}
      <div
        className={`${convPreviewStyle} flex relative h-full flex-col  ${flexing}`}
      >
        <Conversation
          isStreaming={stream.isLoading}
          messages={
            stream.messages.length > 0
              ? (stream.messages as ExtendedMessage[])
              : (messages as ExtendedMessage[])
          }
        />
        <form onSubmit={handleSubmit(onSubmit)} className="sticky  bottom-0 px-5">
          <DisplayError error={error} />
          <InputArea register={register} />
        </form>
      </div>
    </div>
  );
});
Chat.displayName = "Chat";

export default Chat;
