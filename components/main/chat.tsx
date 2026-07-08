"use client";
import React, {
  memo,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import dynamic from "next/dynamic";
import {
  FetchStreamTransport,
  useStream,
} from "@langchain/langgraph-sdk/react";
import { Button } from "../ui/button";
import { Conversation } from "./conversation";
import { MdSwitchRight } from "react-icons/md";
import { ChatMessage, FormField } from "@/app/types";
import { InputArea } from "../custom/inputarea";
import { useForm } from "react-hook-form";
import { Message as LCMessage } from "@langchain/core/messages";

const Preview = dynamic(() => import("@/components/main/preview"));
interface AgentState {
  messages: ChatMessage[];
}

const Chat = memo(() => {
  const [preview, setPreview] = useState<boolean>(false);
  const [threadId, setThreadId] = useState<string>("1");
  const [messages, setMessages] = useState<LCMessage[]>([]);
  const [mountKey, setMountKey] = useState(0);

  const transport = useMemo(() => {
    return new FetchStreamTransport({
      apiUrl: "http://localhost:8000/api/stream",
    });
  }, []);

  const stream = useStream<AgentState>({
    transport,
    assistantId: "agent_01",
    // @ts-expect-error: messages type mismatch ( ts error )
    initialValues: { messages: messages as LCMessage[] },
    onFinish: (state) => {
      if (state.values?.messages) {
        setMessages(state.values.messages);
      }
    },
    // onCreated
    // onThreadId(threadId) {
    //   console.log(threadId);
    // },
    // thread: threadId,
  });

  const convPreviewStyle = preview
    ? "flex-1 hidden md:block w-1/2 m-auto"
    : "w-full md:w-1/2 m-auto";

  const { register, handleSubmit, reset } = useForm<FormField>();

  const onSubmit = async (data: FormField) => {
    await stream.submit({
      messages: [{ type: "human", content: data.input }],
      threadId: threadId,
    });
    reset();
  };

  // const switchThread = (newThreadId: string) => {
  //   setThreadId(newThreadId);
  //   // stream.switchThread(newThreadId);
  // };

  return (
    <div className="flex w-full h-full overflow-x-hidden p-2" key={mountKey}>
      <div className="fixed flex gap-2 p-2 border">
        {["5", "6", "7"].map((t) => (
          <Button
            key={t}
            variant={t === threadId ? "default" : "outline"}
            // onClick={() => switchThread(t)}
          >
            {t}
          </Button>
        ))}
      </div>

      <div className="fixed top-0 left-1/2 -translate-x-1/2 p-2 z-50">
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
      <div className={`${convPreviewStyle} justify-between `}>
        <Conversation messages={stream.messages} />
        <form onSubmit={handleSubmit(onSubmit)} className="sticky bottom-2 p-5">
          <InputArea register={register} />
        </form>
      </div>
    </div>
  );
});
Chat.displayName = "Chat";

export default Chat;
