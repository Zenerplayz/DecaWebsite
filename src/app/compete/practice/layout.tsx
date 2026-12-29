import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/compete/practice");

export default function PracticeLayout({ children }: { children: ReactNode }) {
  return children;
}
