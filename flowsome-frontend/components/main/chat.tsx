/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { ExtendedMessage, FormField, File, Status } from "@/app/types";
import { InputArea } from "../custom/inputarea";
import { Message as LCMessage } from "@langchain/core/messages";
import { useAppContext } from "@/app/context/appcontext";
import { motion, AnimatePresence } from "framer-motion";
import { deleteChats } from "@/helper/api";
import ErrorCard from "../cards/errorcard";
import Settings from "./settings";

const Preview = dynamic(() => import("@/components/main/preview"));

const ChatEdit = memo(() => {
  const [preview, setPreview] = useState<boolean>(false);
  const [status, setStatus] = useState<Status>("idle");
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
    onFinish: () => {
      setStatus("finished");
    },
    threadId: thread,
    onError: (err: unknown) => setError(err as string),
    // initialValues: { messages: messages as LCMessage[] },
  });

  const onSubmit = useCallback(
    async (data: FormField) => {
      try {
        setStatus("loading");
        await stream.submit({
          messages: [
            { type: "human", content: data.input },
            ...(file
              ? [
                  {
                    type: "image",
                    content: file?.url ?? "",
                  },
                ]
              : []),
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
      setError(null);
      return;
    }

    // TODO
    // this function should move to helper.ts
    async function loadThreadHistory() {
      try {
        const response = await fetch(
          `http://localhost:8000/api/threads/${thread}`,
        );
        if (response.ok) {
          const state = await response.json();
          if (state?.values) {
            setMessages(state.values);
          }
        }
      } catch (err) {
        setError("Failed to load thread history");
      }
    }
    loadThreadHistory();
  }, [thread]);

  // const [text, setText] = useState("");
  // const pendingTextRef = useRef("");
  // const rafIdRef = useRef<number | null>(null);

  // Consume stream and batch updates using requestAnimationFrame
  // useEffect(() => {
  //   const handleStream = async () => {
  //     for await (const chunk of stream.messages) {
  //       pendingTextRef.current += chunk;

  //       if (rafIdRef.current === null) {
  //         rafIdRef.current = requestAnimationFrame(() => {
  //           setText(pendingTextRef.current);
  //           rafIdRef.current = null;
  //         });
  //       }
  //     }
  //   };

  //   handleStream();

  //   return () => {
  //     if (rafIdRef.current !== null) {
  //       cancelAnimationFrame(rafIdRef.current);
  //     }
  //   };
  // }, [stream]);

  // console.log("TEXT", JSON.stringify(text));

  const allMessages = useMemo(() => {
    const existingIds = new Set(messages.map((msg) => msg.id)); // get all exisiting ids

    const newStreamMessages = stream.messages.filter(
      (m) => !existingIds.has(m.id),
    );
    return [...messages, ...newStreamMessages] as ExtendedMessage[];
  }, [messages, stream.messages]);

  console.log("messages", allMessages);

  // tailwind dynamic styles
  const convPreviewStyle = preview
    ? "flex-1 hidden md:block w-1/2 m-auto"
    : "w-full md:w-1/2 m-auto";

  const flexing =
    allMessages && allMessages.length > 0
      ? "justify-between"
      : "justify-center";

  return (
    <div className="flex w-full h-full scrollbar p-2">
      <Button
        className="fixed right-0"
        onClick={async () => {
          await deleteChats();
        }}
      >
        DELETE
      </Button>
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
          <Conversation
            isStreaming={stream.isLoading}
            messages={allMessages}
            status={status}
          />
          {/* <DisplayError error={error} /> */}
          <ErrorCard error={error!} />
          <InputArea
            onSubmit={onSubmit}
            setFile={setFile}
            file={file}
            stop={stream.stop}
            status={status}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
});
ChatEdit.displayName = "ChatEdit";

export default ChatEdit;
