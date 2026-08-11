import { memo, useEffect, useState } from "react";
import {
  SettingsModalBody,
  SettingsModalLayout,
  SettingsModalSideBar,
  SettingsModalWrapper,
} from "../modal/settingsModal";
import { BsGear } from "react-icons/bs";
import { IoLogOutOutline } from "react-icons/io5";
import { IconType } from "react-icons/lib";
import { SelectOption } from "@/app/types";
import { useSettingsContext } from "@/app/providers/settingsProvider";

const Settings = memo(() => {
  const { selection, setSelection } = useSettingsContext();
  //   const [selection, setSelection] = useState<string | null>(null);
  const items: { name: SelectOption; icon: IconType }[] = [
    {
      name: "Settings",
      icon: BsGear,
    },
    {
      name: "Logout",
      icon: IoLogOutOutline,
    },
  ];

  return (
    <SettingsModalWrapper>
      <SettingsModalLayout forceOpen={selection === "Settings"}>
        <SettingsModalBody>
          <SettingsModalSideBar items={items} />
        </SettingsModalBody>
      </SettingsModalLayout>
    </SettingsModalWrapper>
  );
});
Settings.displayName = "Settings";

export default Settings;
