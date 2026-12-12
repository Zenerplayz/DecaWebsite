import ChapterBanner from "@/components/chapter-banner";
import PageSeo from "@/components/page-seo";
import { practiceQuestions } from "@/data/questions";
import { clusters } from "@/data/content";
import QuizClient from "./quiz-client";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata("/compete/practice");

export default function PracticePage() {
  return (
    <section className="pt-16 chapter-practice">
      <div className="container-page pb-12">
          <PageSeo route="/compete/practice" />
        <ChapterBanner label="Competition prep" symbol="pencil">
          <h1 className="page-title">
            Practice tests
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-pine-600">
            Choose your cluster and test length. After the test, review your score and explanations for the questions you missed.
          </p>
        </ChapterBanner>
        <div className="practice-stage mt-10">
          <QuizClient questions={practiceQuestions} clusters={clusters} />
        </div>
        <section className="mt-12 max-w-3xl border-t border-pine-900/10 pt-8" aria-labelledby="practice-guide-heading">
          <h2 id="practice-guide-heading" className="font-display text-2xl font-semibold text-pine-950">How to use these DECA practice questions</h2>
          <p className="mt-4 leading-relaxed text-pine-600">
            These are independent study questions, not official DECA exams.
            Choose a cluster, review missed answers and check uncertain explanations
            with your advisor. Your official exam blueprint and event guidelines
            determine the topics and rules for competition.
          </p>
          <a className="text-link mt-4 inline-block" href="https://www.deca.org/compete" target="_blank" rel="noopener noreferrer">Find official event resources</a>
        </section>
      </div>
    </section>
  );
}
