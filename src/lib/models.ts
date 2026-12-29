export type Model = {
  id: string;
  name: string;
  group: "abliterated" | "standard";
  tag?: string;
  input: string;
  cached: string;
  output: string;
  context: string;
  modalities: string;
  quant: string;
  tps: number;
  ttft?: string;
};

export const MODELS: Model[] = [
  { id: "glm-5.3-abliterated", name: "GLM 5.3 Abliterated", group: "abliterated", input: "$1.00", cached: "$0.15", output: "$2.00", context: "1M", modalities: "Text", quant: "NVFP4", tps: 75, ttft: "4.9 s" },
  { id: "glm-5.3-flash-abliterated", name: "GLM 5.3 Flash Abliterated", group: "abliterated", input: "$0.12", cached: "$0.025", output: "$0.50", context: "1M", modalities: "Text, image", quant: "NVFP4", tps: 80, ttft: "3 s" },
  { id: "glm-5.4-abliterated", name: "GLM 5.4 Abliterated", group: "abliterated", tag: "NEW", input: "$1.00", cached: "$0.15", output: "$2.00", context: "1M", modalities: "Text, image", quant: "NVFP4", tps: 65, ttft: "4 s" },
  { id: "deepseek-v4.1-flash-abliterated", name: "DeepSeek V4.1 Flash 1214 Abliterated", group: "abliterated", input: "$0.10", cached: "$0.013", output: "$0.38", context: "1M", modalities: "Text, image", quant: "FP8", tps: 100, ttft: "1 s" },
  { id: "deepseek-v4.1-flash-abliterated-fast", name: "DeepSeek V4.1 Flash 1214 Fast Abliterated", group: "abliterated", tag: "Fast", input: "$0.12", cached: "$0.025", output: "$0.45", context: "1M", modalities: "Text, image", quant: "FP8", tps: 200, ttft: "1 s" },
  { id: "kimi-k3.1-pro-abliterated", name: "Kimi K3.1 Pro Abliterated", group: "abliterated", input: "$1.40", cached: "$0.14", output: "$2.80", context: "1M", modalities: "Text, image", quant: "MXFP4", tps: 60, ttft: "1.5 s" },
  { id: "qwen4-35b-abliterated", name: "Qwen4 35B Abliterated", group: "abliterated", input: "$0.05", cached: "$0.0085", output: "$0.16", context: "1M", modalities: "Text, image", quant: "FP8", tps: 225, ttft: "0.5 s" },
  { id: "deepseek-v4.1-flash-1214", name: "DeepSeek V4.1 Flash 1214", group: "standard", tag: "Fast", input: "$0.02", cached: "$0.0026", output: "$0.09", context: "1M", modalities: "Text, image", quant: "FP8", tps: 200, ttft: "2 s" },
  { id: "deepseek-v4.1-flash-fast", name: "DeepSeek V4.1 Flash 1017", group: "standard", tag: "Ultrafast", input: "$0.014", cached: "$0.002", output: "$0.09", context: "1M", modalities: "Text, image", quant: "FP8", tps: 400, ttft: "2 s" },
  { id: "kimi-k3.1-pro", name: "Kimi K3.1 Pro", group: "standard", input: "$0.25", cached: "$0.15", output: "$2.50", context: "1M", modalities: "Text, image", quant: "MXFP4", tps: 200 },
  { id: "kimi-3.1-pro-fast", name: "Kimi K3.1 Pro Fast", group: "standard", tag: "Fast", input: "$1.00", cached: "$0.15", output: "$4.50", context: "1M", modalities: "Text, image", quant: "MXFP4", tps: 300 },
  { id: "minimax-m3.1-flash", name: "Minimax M3.1 Flash", group: "standard", tag: "Fast", input: "$0.02", cached: "$0.002", output: "$0.08", context: "1M", modalities: "Text, image", quant: "FP8", tps: 200 },
  { id: "ergo-1.0", name: "Ergo 1.0", group: "standard", tag: "Fast", input: "$1.00", cached: "$0.04", output: "$3.00", context: "1M", modalities: "Text, image", quant: "MXFP8", tps: 300 },
];

/** Case-insensitive match on the model name or id; an empty query keeps everything. */
export function filterModels(models: Model[], query: string): Model[] {
  const q = query.trim().toLowerCase();
  if (!q) return models;
  return models.filter((m) => m.name.toLowerCase().includes(q) || m.id.includes(q));
}
