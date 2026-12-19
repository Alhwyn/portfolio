import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Writing by Alhwyn Geonzon.",
};

export default function WritingPage() {
  return (
    <main className="relative flex min-h-[calc(100dvh-9rem)] items-center justify-center px-6 pb-16 sm:min-h-[calc(100dvh-8rem)] sm:px-10 lg:px-16">
      <p className="m-0 text-[15px] leading-snug text-muted-foreground">
        empty
      </p>
    </main>
  );
}
