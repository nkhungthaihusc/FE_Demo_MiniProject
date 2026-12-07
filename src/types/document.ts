export type DocumentNodeType = "folder" | "file";

export interface DocumentNode {
  id: string;
  name: string;
  slug: string;
  type: DocumentNodeType;
  /** External URL (e.g. Google Drive / GitHub / Notion) for files or external links */
  externalUrl?: string;
  fileType?: "pdf" | "rar" | "image" | "doc" | "link";
  updatedAt?: string;
  children?: DocumentNode[];
}

export interface DocumentListItem {
  id: string;
  name: string;
  slug: string;
  type: DocumentNodeType;
  href: string;
  external?: boolean;
  fileType?: DocumentNode["fileType"];
  updatedAt?: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface DocumentFolderResponse {
  currentFolderName: string;
  breadcrumbs: BreadcrumbItem[];
  items: DocumentListItem[];
  notFound?: boolean;
}

export interface DocumentSearchHit {
  id: string;
  name: string;
  type: DocumentNodeType;
  pathLabel: string;
  href: string;
  external?: boolean;
}

export interface DocumentSearchResponse {
  query: string;
  folders: DocumentSearchHit[];
  files: DocumentSearchHit[];
}
