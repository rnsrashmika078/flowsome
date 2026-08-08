"use client";
import { FormField } from "@/app/types";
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
import Image from "next/image";
import { uploadImage } from "@/helper/api";
import { useSelector } from "react-redux";
import { StoreState } from "@/app/redux/store";
import ImageSkeleton from "./skeleton";
interface InputAreaProps {
  onSubmit: (data: FormField) => void;
  file: string | null;
  setFile: React.Dispatch<React.SetStateAction<string | null>>;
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
      const url = await uploadImage(rawFile, user?.id);
      setLoading(false);
      setFile(url);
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
              {loading ? (
                <ImageSkeleton />
              ) : (
                file && (
                  <Image
                    src={file}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-xl"
                    alt="attach_image"
                  />
                )
              )}
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>
    </form>
  );
};
