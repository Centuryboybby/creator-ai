"use client";

import PageWrapper from "./PageWrapper";
import ToolHeader from "./ToolHeader";

type Props = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function ToolLayout({
  title,
  description,
  children,
}: Props) {
  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">
        <ToolHeader
          title={title}
          description={description}
        />

        {children}
      </div>
    </PageWrapper>
  );
}