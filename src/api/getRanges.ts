import type {Ranges} from "../types/ranges.ts";

export async function getRanges(): Promise<Ranges> {
  const res = await fetch('/wp-json/pumps/v1/ranges');
  if (!res.ok) {
    throw new Error(`Ranges: ${res.status}`);
  }
  return res.json();
}
