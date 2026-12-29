import { ArrowUpRight } from "lucide-react";
import { CHAPTER_LINKS, CHAPTER_PHOTOS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";
import { PhotoShowcase } from "@/components/PhotoShowcase";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/socials");

export default function SocialsPage() {
  return <>
    <PageHeader title="Chapter gallery" action={
      <a href={CHAPTER_LINKS.instagramUrl} className="text-link" target="_blank" rel="noreferrer">
        Follow {CHAPTER_LINKS.instagramHandle} <ArrowUpRight />
      </a>
    }/>
    <div className="wrap all-photos"><PhotoShowcase photos={CHAPTER_PHOTOS} /></div>
  </>;
}
