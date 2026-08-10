"use client";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  FetchStreamTransport,
  useStream,
} from "@langchain/langgraph-sdk/react";
import { Button } from "../ui/button";
import { Conversation } from "./conversation";
import { MdSwitchRight } from "react-icons/md";
import { ExtendedMessage, FormField, File } from "@/app/types";
import { InputArea } from "../custom/inputarea";
import { Message as LCMessage } from "@langchain/core/messages";
import { useAppContext } from "@/app/context/appcontext";
import DisplayError from "../ui/error";
import { motion, AnimatePresence } from "framer-motion";

const Preview = dynamic(() => import("@/components/main/preview"));

// interface AgentState {
//   messages: ChatMessage[];
// }

const Chat = memo(() => {
  const [preview, setPreview] = useState<boolean>(false);
  const [messages, setMessages] = useState<LCMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const { thread } = useAppContext();

  const transport = useMemo(() => {
    return new FetchStreamTransport({
      apiUrl: "http://localhost:8000/api/stream",
    });
  }, []);

  const stream = useStream({
    transport,
    onMetadataEvent(data) {
      console.log(data);
    },
    threadId: thread,
    onError: (err: unknown) => setError(err as string),
    // initialValues: { messages: messages as ExtendedMessage[] },
  });

  const onSubmit = useCallback(
    async (data: FormField) => {
      try {
        await stream.submit({
          messages: [
            { type: "human", content: data.input },
            file ? { type: "image", url: file } : {},
          ],
          threadId: thread,
        });
        if (file) setFile(null);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "failed to send a message";
        setError(errorMessage);
      }
    },
    [file, stream, thread],
  );

  useEffect(() => {
    if (!thread) {
      setMessages([]);
      return;
    }

    // TODO
    // this function should move to helper.ts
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

  const allMessages = useMemo(() => {
    return (
      stream.messages.length > 0 ? stream.messages : messages
    ) as ExtendedMessage[];
  }, [messages, stream.messages]);

  // tailwind dynamic styles
  const convPreviewStyle = preview
    ? "flex-1 hidden md:block w-1/2 m-auto"
    : "w-full md:w-1/2 m-auto";

  const flexing =
    allMessages && allMessages.length > 0
      ? "justify-between"
      : "justify-center";

  console.log("AL MESSAGES ", allMessages);
  return (
    <div className="flex w-full h-full scrollbar p-2">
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
      <AnimatePresence>
        <motion.div
          className={`${convPreviewStyle} flex relative h-full flex-col ${flexing} `}
        >
          <Conversation isStreaming={stream.isLoading} messages={allMessages} />
          <DisplayError error={error} />
          <InputArea onSubmit={onSubmit} setFile={setFile} file={file} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
});
Chat.displayName = "Chat";

export default Chat;
