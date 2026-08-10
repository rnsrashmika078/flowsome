import { File } from "@/app/types";
import { fileFormat } from "@/helper/fileformat";
import Image from "next/image";
import Pdf from "@/public/images/pdf.png";
import { memo } from "react";
const Preview = memo(({ file }: { file: File | null }) => {
  if (!file) return;
  const format = fileFormat(file);

  if (format === "file")
    return (
      <Image
        src={Pdf}
        width={96}
        height={96}
        className="w-24 h-24 rounded-xl"
        alt="attach_image"
      />
    );

  return (
    <Image
      src={file.url}
      width={96}
      height={96}
      className="w-24 h-24 rounded-xl"
      alt="attach_image"
    />
  );
});
Preview.displayName = "Preview";

export default Preview;
