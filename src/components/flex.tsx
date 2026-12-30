import { type ClassValue } from "clsx";
import { forwardRef, ReactNode } from "react";

export type FlexProps = {
  column?: boolean;
  id?: string;
  className?: ClassValue;
  children?: ReactNode;
  style?: CSSProperties;
};

export const Flex = forwardRef(({ column }: FlexProps, ref) => {
  return <div ref={ref} display="flex" direction={column ? "column" : "row"} />;
});
