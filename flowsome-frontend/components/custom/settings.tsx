import { HTMLAttributes, memo, ReactNode, useRef } from "react";
import Image from "next/image";
import DisplayPicture from "@/public/dp.png";
import { MiniModal, MiniModalLayout, MiniModalWrapper } from "../modal/modals";

interface SettingsProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  name?: string;
  additional?: string;
  displayPicture?: string;
}
export const Settings = memo(({ children, ...rest }: SettingsProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  return (
    <div
      {...rest}
      ref={ref}
      className="flex hover:bg-hover p-2 rounded-xl w-full gap-2 items-center justify-between"
    >
      {children}
      <MiniModalWrapper>
        <MiniModalLayout>
          <UserCard />
          <MiniModal />
        </MiniModalLayout>
      </MiniModalWrapper>
    </div>
  );
});

export const UserCard = ({
  additional,
  name,
  displayPicture,
}: SettingsProps) => {
  return (
    <div className="flex gap-2 items-center">
      <Image
        src={DisplayPicture ?? displayPicture}
        alt="display_picture"
        width={32}
        height={32}
        className="w-8 h-8 rounded-full"
      />
      <div className="flex flex-col">
        <span>{`${name ?? "Rashmika Siriwardhana"}`}</span>
        <span className="text-xs">{`${additional ?? "Free"}`}</span>
      </div>
    </div>
  );
};

Settings.displayName = "Settings";
