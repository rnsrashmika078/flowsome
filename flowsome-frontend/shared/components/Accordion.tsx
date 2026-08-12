import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdArrowDropdown } from "react-icons/io";
import { PiSpinner } from "react-icons/pi";
import { Status } from "@/features/chat/types/chat.types";
import { Message } from "@/shared/components/Message";
import Markdown from "@/shared/components/Markdown";
interface Accordion {
  status: Status;
  reasoning_content?: string;
}
const Accordion = ({ reasoning_content, status }: Accordion) => {
  const [hidden, setHidden] = useState<boolean>(false);
  const [startTime, setStartTime] = useState("");
  useEffect(() => {
    const storeTime = () => {
      setStartTime(new Date().toLocaleTimeString());
    };
    storeTime();
  }, []);
  if (!reasoning_content) return;
  return (
    <Message align={"start"} onClick={() => setHidden((prev) => !prev)}>
      <div className="border rounded-2xl bg-accent text-xs w-full ">
        <div className="px-2 py-1 flex w-full font-bold border-b rounded-2xl text-md italic justify-between items-center">
          <div className="flex items-center gap-2 justify-center">
            {/* {status === ""} */}
            <PiSpinner className="animate-spin" size={20} />
            <span className="">Thinking...</span>
            <span className="">{startTime}</span>
          </div>

          <IoMdArrowDropdown size={25} />
        </div>
        <AnimatePresence>
          {!hidden && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-2"
            >
              <Markdown content={reasoning_content} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Message>
  );
};

export default Accordion;
