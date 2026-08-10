"use client";
import { File, FormField } from "@/app/types";
import { Field, FieldGroup } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { IoMdSend } from "react-icons/io";
import { IoIosAttach } from "react-icons/io";
import { useSelector } from "react-redux";
import { StoreState } from "@/app/redux/store";
import ImageSkeleton from "./skeleton";
import { uploadImage } from "@/helper/uploadImage";
import Preview from "./preview";
interface InputAreaProps {
  onSubmit: (data: FormField) => void;
  file: File | null;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
}
export const InputArea = ({ file, onSubmit, setFile }: InputAreaProps) => {
  const user = useSelector((store: StoreState) => store.auth.user);
  const [loading, setLoading] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { isSubmitted },
  } = useForm<FormField>();

  const input = useWatch({
    control,
    name: "input",
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const handleFileUpload = useCallback(() => {
    if (!inputRef.current) return;
    inputRef.current.click();
  }, []);

  const handleOnChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      const rawFile = e.target.files?.[0];
      if (!rawFile) return;
      setLoading(true);
      const imageData = await uploadImage(rawFile, user?.id);
      setLoading(false);
      setFile({ url: imageData?.secure_url, format: imageData?.format });
    },
    [user?.id],
  );

  useEffect(() => {
    if (!isSubmitted) return;
    reset();
  }, [isSubmitted, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="sticky  bottom-0 px-5">
      <FieldGroup className="w-full">
        <Field className="bg-input rounded-md">
          <InputGroup className="border border-border">
            <InputGroupTextarea
              {...register("input")}
              id="block-end-textarea"
              disabled={false}
              className="min-h-10 h-10 max-h-42 "
              placeholder="Write a comment..."
            />
            <InputGroupAddon align="block-end">
              <InputGroupButton
                variant="default"
                size="sm"
                className=""
                type="button"
                disabled={false}
                onClick={handleFileUpload}
              >
                <IoIosAttach />
              </InputGroupButton>
              <input
                type="file"
                onChange={handleOnChange}
                className="hidden"
                ref={inputRef}
              />
              <InputGroupButton
                disabled={!input}
                variant="default"
                size="sm"
                className="ml-auto"
                type="submit"
              >
                <IoMdSend />
              </InputGroupButton>
            </InputGroupAddon>
            <InputGroupAddon align="block-start">
              {loading ? <ImageSkeleton /> : <Preview file={file} />}
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>
    </form>
  );
};
