import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning",
  description: "Learning by Alhwyn Geonzon.",
  alternates: {
    canonical: "/learning",
  },
};

export default function WritingPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center px-6 pb-16 sm:px-10 lg:px-16">
      <p className="m-0 text-[15px] leading-snug text-muted-foreground">
        empty
      </p>
    </main>
  );
}
