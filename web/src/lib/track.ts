import { analyticsConfig } from "@/lib/config";

export const TRACK_GOALS = {
  fileSelect: "file_select",
  download: "download",
  zipDownload: "zip_download",
} as const;

export type TrackParams = Record<string, string | number | boolean | undefined>;

/** События GA4 / Метрика. Не передавать имена файлов и содержимое. */
export function track(name: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;

  const payload: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) payload[key] = value;
  }

  const { ga4Id, ga4IdRu, ymId } = analyticsConfig;

  if ((ga4Id || ga4IdRu) && typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }

  if (ymId && typeof window.ym === "function") {
    window.ym(Number(ymId), "reachGoal", name, payload);
  }
}
