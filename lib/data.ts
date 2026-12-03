import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

function resolveDataPath(filename: string): string {
  const filePath = path.resolve(DATA_DIR, filename);
  if (!filePath.startsWith(DATA_DIR + path.sep)) {
    throw new Error("Invalid data file path");
  }
  return filePath;
}

export function readDataFile<T>(filename: string): T {
  const filePath = resolveDataPath(filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

export function writeDataFile<T>(filename: string, data: T): void {
  const filePath = resolveDataPath(filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
}
