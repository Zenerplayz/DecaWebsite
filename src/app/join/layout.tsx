import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/join");

export default function JoinLayout({ children }: { children: ReactNode }) {
  return children;
}
