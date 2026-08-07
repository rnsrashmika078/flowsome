import { HTMLAttributes, memo } from "react";
import Image from "next/image";
import DisplayPicture from "@/public/dp.png";
import { Button } from "../ui/button";

interface SettingsProps extends HTMLAttributes<HTMLDivElement> {
  name?: string;
  additional?: string;
  displayPicture?: string;
}
const Settings = memo(
  ({ additional, name, displayPicture, ...rest }: SettingsProps) => {
    return (
      <div
        {...rest}
        className="flex hover:bg-hover p-2 rounded-xl w-full gap-2 items-center justify-between"
      >
        <div className="flex gap-2">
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
        <Button>Upgrade</Button>
      </div>
    );
  },
);

Settings.displayName = "Settings";

export default Settings;
