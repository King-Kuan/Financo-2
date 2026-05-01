import * as React from "react";
import { cn } from "@/lib/utils";

export const sum = (numbers: number[]): number => {
  return numbers.reduce((acc, curr) => acc + curr, 0);
};
