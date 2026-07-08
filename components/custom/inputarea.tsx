"use client";
import { RegisterType } from "@/app/types";
import { Field, FieldGroup } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";

import { IoMdSend } from "react-icons/io";

interface InputAreaProps {
  register: RegisterType;
}
export function InputArea({ register }: InputAreaProps) {
  return (
    <FieldGroup className="w-full ">
      <Field className="bg-input rounded-md">
        <InputGroup className="border border-border">
          <InputGroupTextarea
            {...register("input")}
            id="block-end-textarea"
            placeholder="Write a comment..."
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton
              variant="default"
              size="sm"
              className="ml-auto"
              type="submit"
            >
              <IoMdSend />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        {/* <FieldDescription className="text-center">
          Make sure to add no mistake
        </FieldDescription> */}
      </Field>
    </FieldGroup>
  );
}
