import { forwardRef, ReactNode, useState } from "react";

interface MiniModalProps {
  children?: ReactNode;
  className?: string;
}
export const MiniModalLayout = forwardRef<HTMLDivElement, MiniModalProps>(
  ({ children, className, ...rest }, ref) => {
    const [open, setOpen] = useState<boolean>(false);
    return (
      <div
        className={`${className} `}
        {...rest}
        ref={ref}
        onClick={(e) => {
          if (e.target !== e.currentTarget) {
            setOpen(true);
          }
        }}
      >
        {open && children}
      </div>
    );
  },
);

MiniModalLayout.displayName = "MiniModalLayout";

export const MiniModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div
      onClick={(e) => {
        if (e.target !== e.currentTarget) {
          setOpen(true);
        }
      }}
    ></div>
  );
};
