import { Client, Account, Databases, Storage } from "appwrite";
import {
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
  BUCKET_ID,
} from "./constants";

export const client = new Client();

if (typeof window !== "undefined" && APPWRITE_PROJECT_ID) {
  client.setEndpoint(APPWRITE_ENDPOINT).setProject(APPWRITE_PROJECT_ID);
}

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

/**
 * Generate Appwrite storage image URL using the /view endpoint so images load
 * on all Appwrite plans (free/starter plans block /preview image transformations
 * with 403 storage_image_transformations_blocked).
 * Falls back gracefully to placeholder if fileId is absent or invalid.
 */
export function getProduceImageUrl(
  fileId?: string | null,
  _width: number = 600,
  _quality: number = 80
): string {
  if (!fileId) {
    return "/images/produce/placeholder.svg";
  }

  // If fileId is already a full URL or data URI, return directly
  if (
    fileId.startsWith("http://") ||
    fileId.startsWith("https://") ||
    fileId.startsWith("data:")
  ) {
    return fileId;
  }

  if (!APPWRITE_PROJECT_ID || !BUCKET_ID) {
    return "/images/produce/placeholder.svg";
  }

  const endpoint = APPWRITE_ENDPOINT.replace(/\/+$/, "");
  return `${endpoint}/storage/buckets/${encodeURIComponent(BUCKET_ID)}/files/${encodeURIComponent(fileId)}/view?project=${encodeURIComponent(APPWRITE_PROJECT_ID)}`;
}
