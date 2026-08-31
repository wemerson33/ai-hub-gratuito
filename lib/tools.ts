export type AiTool = {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  free: "free" | "freemium";
};

export const tools: AiTool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "Conversational AI assistant for writing, coding, and brainstorming.",
    category: "Chat",
    url: "https://chat.openai.com",
    free: "freemium",
  },
  {
    id: "claude",
    name: "Claude",
    description: "Helpful AI assistant with a large context window for long documents.",
    category: "Chat",
    url: "https://claude.ai",
    free: "freemium",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    description: "AI answer engine that cites its sources as you search.",
    category: "Search",
    url: "https://www.perplexity.ai",
    free: "freemium",
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    description: "Open platform to explore, run, and share thousands of open models.",
    category: "Models",
    url: "https://huggingface.co",
    free: "free",
  },
  {
    id: "stable-diffusion",
    name: "Stable Diffusion",
    description: "Open image-generation model you can run locally for free.",
    category: "Image",
    url: "https://stability.ai",
    free: "free",
  },
  {
    id: "whisper",
    name: "Whisper",
    description: "Open speech-to-text model for accurate audio transcription.",
    category: "Audio",
    url: "https://github.com/openai/whisper",
    free: "free",
  },
  {
    id: "ollama",
    name: "Ollama",
    description: "Run open large language models locally with a single command.",
    category: "Models",
    url: "https://ollama.com",
    free: "free",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    description: "Multimodal AI assistant that understands text, images, and code.",
    category: "Chat",
    url: "https://gemini.google.com",
    free: "freemium",
  },
  {
    id: "suno",
    name: "Suno",
    description: "Generate original songs and music from a text prompt.",
    category: "Audio",
    url: "https://suno.com",
    free: "freemium",
  },
  {
    id: "leonardo",
    name: "Leonardo.Ai",
    description: "Create production-quality images and assets with generative AI.",
    category: "Image",
    url: "https://leonardo.ai",
    free: "freemium",
  },
];

export const categories = ["All", ...Array.from(new Set(tools.map((t) => t.category)))];

export function filterTools(query: string, category: string): AiTool[] {
  const q = query.trim().toLowerCase();
  return tools.filter((t) => {
    const matchesCategory = category === "All" || t.category === category;
    const matchesQuery =
      q === "" ||
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}
