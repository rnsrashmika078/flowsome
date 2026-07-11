"use client";
import { useAppContext } from "@/app/context/appcontext";
import { useFocus } from "@/helper/common";
import React, { useRef } from "react";
import { MdOutlineAutoMode } from "react-icons/md";

const SideBar = () => {
  const threads = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const { thread, setThread, setToggle, toggle } = useAppContext();
  const toggleStyle = `${!toggle ? "w-0" : "w-[300px]"} `;
  const focusRef = useRef<HTMLDivElement | null>(null);
  const focus = useFocus(focusRef);
  console.log("toggle state", toggle);

  return (
    <div
      ref={focusRef}
      className={`z-100 fixed top-0 left-0 h-screen bg-accent ${toggleStyle} transition-all duration-300`}
    >
      {toggle ? "YES" : "NO"}
      <div
        className="p-2 "
        onClick={() => {
          setToggle((prev) => !prev);
        }}
      >
        <MdOutlineAutoMode className="flex top-2 left-2" />
        <div className={toggle ? "flex flex-col" : "hidden"}>
          <h1 className="py-2 px-2 mt-5">Threads</h1>
          <hr></hr>
          {threads.map((t) => (
            <div
              onClick={() => setThread(t)}
              className={`  flex-col px-5 mt-1 cursor-pointer transition-all py-2 hover:bg-background select-none rounded-2xl ${
                thread === t ? "bg-background" : ""
              } w-full`}
              key={t}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
