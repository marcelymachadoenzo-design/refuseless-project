import { useQuery } from "@tanstack/react-query";

import {
  getPricing,
  modelCachePriceUsd,
  modelInputPriceUsd,
  modelOutputPriceUsd,
  type PricingModel,
} from "./gateway";
import { MODELS, type Model } from "./models";

/** Formats a US$ price per 1M tokens like the catalog table (e.g. "$0.025"). */
export function formatModelPrice(value: number): string {
  const rounded = Math.round(value * 1_000_000) / 1_000_000;
  const fixed = rounded.toFixed(4).replace(/0+$/, "");
  const decimals = fixed.split(".")[1] ?? "";
  const text = decimals.length < 2 ? rounded.toFixed(2) : fixed;
  return `$${text}`;
}

/**
 * Merges the gateway's live model catalog (names, ratios, enabled groups) with
 * the static presentation metadata (pretty name, modalities, quant, speed).
 * Passing a group ratio scales the selling price for that group.
 */
export function mergeCatalog(pricing: PricingModel[], groupRatio = 1): Model[] {
  return pricing.map((p) => {
    const meta = MODELS.find((m) => m.id === p.model_name);
    const input = modelInputPriceUsd(p) * groupRatio;
    const output = modelOutputPriceUsd(p) * groupRatio;
    const cached = modelCachePriceUsd(p) * groupRatio;
    return {
      id: p.model_name,
      name: meta?.name ?? p.model_name,
      group: meta?.group ?? "standard",
      ...(meta?.tag !== undefined ? { tag: meta.tag } : {}),
      input: formatModelPrice(input),
      cached: formatModelPrice(cached),
      output: formatModelPrice(output),
      context: meta?.context ?? "1M",
      modalities: meta?.modalities ?? "Texto",
      quant: meta?.quant ?? "—",
      tps: meta?.tps ?? 0,
      ...(meta?.ttft !== undefined ? { ttft: meta.ttft } : {}),
    };
  });
}

/** Live catalog from the gateway; falls back to the static list while loading. */
export function useCatalog(): { models: Model[]; live: boolean } {
  const query = useQuery({
    queryKey: ["pricing"],
    queryFn: getPricing,
    staleTime: 60_000,
  });
  if (!query.data) return { models: MODELS, live: false };
  const ratio = query.data.group_ratio["default"] ?? 1;
  return { models: mergeCatalog(query.data.data, ratio), live: true };
}
