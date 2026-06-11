const LM_STUDIO_API_BASE = "/lmstudio/v1";

type LmStudioModelsResponse = {
  data?: Array<{
    id?: string;
  }>;
};

type LmStudioChatResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
      reasoning_content?: string | null;
    };
  }>;
};

export async function requestLmStudioText(params: {
  systemPrompt: string;
  userPrompt: string;
  maxTokens?: number;
  temperature?: number;
}): Promise<
  | {
      ok: true;
      text: string;
      source: "lm-studio";
    }
  | {
      ok: false;
      reason: string;
    }
> {
  try {
    const modelId = await getLoadedModelId();

    if (!modelId) {
      return {
        ok: false,
        reason: "LM Studio: модель не найдена через /v1/models.",
      };
    }

    const response = await fetchJsonWithTimeout<LmStudioChatResponse>(
      `${LM_STUDIO_API_BASE}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: modelId,
          messages: [
            {
              role: "system",
              content: params.systemPrompt,
            },
            {
              role: "user",
              content: params.userPrompt,
            },
          ],
          temperature: params.temperature ?? 0.35,
          top_p: 0.85,
          max_tokens: params.maxTokens ?? 320,
          stream: false,
        }),
      },
      120_000
    );

    const text = getAssistantContent(response);

    if (!text) {
      return {
        ok: false,
        reason: "LM Studio: пустой ответ.",
      };
    }

    return {
      ok: true,
      text,
      source: "lm-studio",
    };
  } catch (error) {
    return {
      ok: false,
      reason: getReadableErrorReason(error),
    };
  }
}

async function getLoadedModelId(): Promise<string | null> {
  const response = await fetchJsonWithTimeout<LmStudioModelsResponse>(
    `${LM_STUDIO_API_BASE}/models`,
    {
      method: "GET",
    },
    5_000
  );

  return response.data?.find((model) => Boolean(model.id))?.id ?? null;
}

function getAssistantContent(response: LmStudioChatResponse): string | null {
  const message = response.choices?.[0]?.message;

  if (typeof message?.content === "string" && message.content.trim()) {
    return message.content.trim();
  }

  if (
    typeof message?.reasoning_content === "string" &&
    message.reasoning_content.trim()
  ) {
    return message.reasoning_content.trim();
  }

  return null;
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function getReadableErrorReason(error: unknown): string {
  if (error instanceof DOMException && error.name === "AbortError") {
    return "LM Studio: превышено время ожидания ответа.";
  }

  if (error instanceof Error) {
    return `LM Studio: ошибка запроса: ${error.message}`;
  }

  return "LM Studio: неизвестная ошибка запроса.";
}

export function truncateText(value: string, maxLength: number): string {
  const normalizedValue = value.replace(/\s+/g, " ").trim();

  if (normalizedValue.length <= maxLength) {
    return normalizedValue;
  }

  return `${normalizedValue.slice(0, maxLength - 3).trim()}...`;
}
