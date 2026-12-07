import type { Metadata } from "next";
import { Suspense } from "react";
import { DocumentExplorer } from "@/components/document/DocumentExplorer";
import { documentService } from "@/services/documentService";

export const metadata: Metadata = {
  title: "Tài liệu | Ban học tập Công nghệ Phần mềm",
  description: "Kho tài liệu học tập Ban học tập Đoàn khoa Công nghệ Phần mềm",
};

async function DocumentContent({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const { path = [] } = await params;
  const folderData = await documentService.getFolderByPath(path);
  return <DocumentExplorer folderData={folderData} />;
}

function DocumentSkeleton() {
  return (
    <div>
      <div className="flex h-[200px] flex-col items-center justify-center bg-gradient-to-r from-primary/30 to-primary-to/30 px-p-body">
        <div className="h-9 w-56 animate-pulse rounded bg-bg/60" />
        <div className="mt-4 h-11 w-full max-w-[800px] animate-pulse rounded-md bg-bg/80" />
      </div>
      <div className="mx-auto max-w-container space-y-3 p-p-body">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-12 w-full animate-pulse rounded bg-bg-light"
          />
        ))}
      </div>
    </div>
  );
}

export default function DocumentPage({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  return (
    <Suspense fallback={<DocumentSkeleton />}>
      <DocumentContent params={params} />
    </Suspense>
  );
}
