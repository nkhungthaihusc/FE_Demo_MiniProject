"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { documentService } from "@/services/documentService";
import type {
  DocumentFolderResponse,
  DocumentListItem,
  DocumentSearchResponse,
} from "@/types/document";
import { CopyIcon, FileIcon, FolderIcon, SearchIcon } from "../Icons";

export function DocumentExplorer({
  folderData,
}: {
  folderData: DocumentFolderResponse;
}) {
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] =
    useState<DocumentSearchResponse | null>(null);
  const [searching, setSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await documentService.searchDocuments(trimmed);
        if (!cancelled) {
          setSearchResult(res);
          setDropdownOpen(true);
        }
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (!value.trim()) {
      setSearchResult(null);
      setSearching(false);
      setDropdownOpen(false);
    } else {
      setSearching(true);
      setDropdownOpen(true);
    }
  };

  const handleCopy = async (item: DocumentListItem) => {
    const url = item.external
      ? item.href
      : `${window.location.origin}${item.href}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <div>
      {/* Search Banner */}
      <div className="flex h-[200px] flex-col items-center justify-center bg-gradient-to-r from-primary/30 to-primary-to/30 px-p-body">
        <h2 className="mb-4 text-center text-3xl font-bold leading-tight text-text-dark sm:text-4xl">
          Tài liệu học tập
        </h2>

        <div
          ref={containerRef}
          className="relative flex h-11 w-full max-w-[800px] items-center rounded-md bg-bg px-3 shadow-sm"
        >
          <div className="text-text">
            <SearchIcon className="h-5 w-5" />
          </div>
          <input
            type="text"
            value={query}
            onFocus={() => {
              if (query.trim()) setDropdownOpen(true);
            }}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Tìm tài liệu..."
            className="h-full flex-1 rounded-md bg-bg px-3 text-text-dark placeholder:text-text-light focus:outline-none"
          />

          {/* Search Results Dropdown */}
          {dropdownOpen && query.trim() && (
            <div className="absolute top-full right-0 left-0 z-30 mt-1 max-h-[400px] overflow-auto rounded-md border border-black/10 bg-bg p-3 shadow-lg dark:border-gray-800">
              {searching ? (
                <div className="py-6 text-center text-sm text-text">
                  Đang tìm kiếm...
                </div>
              ) : searchResult &&
                (searchResult.folders.length > 0 ||
                  searchResult.files.length > 0) ? (
                <div className="space-y-3">
                  {searchResult.folders.length > 0 && (
                    <div>
                      <div className="mb-1.5 font-semibold text-text-semidark">
                        Thư mục:
                      </div>
                      <div className="space-y-2">
                        {searchResult.folders.map((folder) => (
                          <Link
                            key={folder.id}
                            href={folder.href}
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center rounded border border-black/10 p-3 transition-colors hover:bg-bg-light dark:border-gray-800"
                          >
                            <div className="pr-3">
                              <FolderIcon className="h-6 w-6 text-yellow-400" />
                            </div>
                            <div className="pr-4 font-medium text-text-dark">
                              {folder.name}
                            </div>
                            <div className="flex-1 truncate text-right text-sm text-text">
                              {folder.pathLabel}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResult.files.length > 0 && (
                    <div>
                      <div className="mb-1.5 font-semibold text-text-semidark">
                        File:
                      </div>
                      <div className="space-y-2">
                        {searchResult.files.map((file) => (
                          <a
                            key={file.id}
                            href={file.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center rounded border border-black/10 p-3 transition-colors hover:bg-bg-light dark:border-gray-800"
                          >
                            <div className="pr-3">
                              <FileIcon className="h-6 w-6 text-blue-400" />
                            </div>
                            <div className="pr-4 font-medium text-text-dark">
                              {file.name}
                            </div>
                            <div className="flex-1 truncate text-right text-sm text-text">
                              {file.pathLabel}
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-6 text-center text-sm text-text">
                  Không tìm thấy kết quả phù hợp cho &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="flex flex-wrap items-center gap-2 px-p-body py-4 text-sm">
        {folderData.breadcrumbs.map((crumb, idx) => {
          const isLast = idx === folderData.breadcrumbs.length - 1;
          return (
            <div key={crumb.href} className="flex items-center gap-2">
              {idx > 0 && <span className="text-text-light">/</span>}
              {isLast ? (
                <span className="font-semibold text-text-dark">
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="font-medium text-text-semidark transition-colors hover:text-primary"
                >
                  {crumb.label}
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="min-h-[250px] px-p-body pb-8">
        {folderData.notFound ? (
          <div className="rounded-lg border border-black/10 bg-bg-light p-8 text-center dark:border-gray-800">
            <p className="text-lg font-semibold text-text-dark">
              Không tìm thấy thư mục này
            </p>
            <Link
              href="/document"
              className="btn btn-contain btn-primary mt-4 inline-flex"
            >
              Quay về Tài liệu
            </Link>
          </div>
        ) : folderData.items.length === 0 ? (
          <div className="rounded-lg border border-black/10 bg-bg-light p-8 text-center text-text dark:border-gray-800">
            Thư mục hiện chưa có tài liệu nào.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-black/10 text-left text-sm font-semibold text-text-semidark dark:border-gray-800">
                  <th className="w-16 p-3 text-center">Loại</th>
                  <th className="p-3">Tên</th>
                  <th className="w-28 p-3 text-right">Tuỳ chọn</th>
                </tr>
              </thead>
              <tbody>
                {folderData.items.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-black/5 transition-colors hover:bg-bg-light dark:border-gray-800/80"
                  >
                    <td className="p-3">
                      <div className="flex justify-center">
                        {item.type === "folder" ? (
                          <FolderIcon className="h-6 w-6 text-yellow-400" />
                        ) : (
                          <FileIcon className="h-6 w-6 text-blue-400" />
                        )}
                      </div>
                    </td>
                    <td className="p-3 font-medium text-text-dark">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full transition-colors hover:text-primary"
                        >
                          {item.name}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="block w-full transition-colors hover:text-primary"
                        >
                          {item.name}
                        </Link>
                      )}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          title="Sao chép liên kết"
                          aria-label={`Sao chép liên kết ${item.name}`}
                          className="cursor-pointer rounded p-1 text-text transition-opacity hover:text-primary hover:opacity-80"
                        >
                          {copiedId === item.id ? (
                            <span className="text-xs font-semibold text-primary">
                              Đã chép
                            </span>
                          ) : (
                            <CopyIcon className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="mx-auto flex max-w-4xl flex-col items-center space-y-2 px-p-body pt-4 pb-10 text-center text-sm text-text">
        <p>
          <strong className="text-text-semidark">
            Ban học tập Công nghệ Phần mềm
          </strong>{" "}
          xin phép miễn trừ mọi trách nhiệm đối với mọi hoạt động, hậu quả, ảnh
          hưởng từ việc sử dụng các tài liệu được cung cấp trên trang này. Ban
          không chịu trách nhiệm về sự chính xác của tài liệu cũng như về độ cập
          nhật của tài liệu.
        </p>
        <p>
          Đây là một dự án cộng đồng, tài liệu được cung cấp bởi các thành
          viên, cộng tác viên và cộng đồng sinh viên, mong muốn giúp đỡ sinh
          viên trong trường trong quá trình học tập. Nếu có sai sót hoặc bạn có
          tài liệu muốn đóng góp, có thể liên hệ chúng mình qua email ở dưới
          trang!
        </p>
        <p>
          Nếu có vấn đề về quyền sở hữu trí tuệ, vui lòng liên lạc qua email để
          được xử lý.
        </p>
        <p className="font-medium text-text-semidark">
          - Ban học tập Công nghệ Phần mềm -
        </p>
      </div>
    </div>
  );
}
