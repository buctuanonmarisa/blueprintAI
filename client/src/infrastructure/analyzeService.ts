export interface AnalyzeOptions {
  requirements: string;
  onStatus: (message: string) => void;
  onChunk: (text: string) => void;
  onResult: (data: unknown) => void;
  onError: (message: string) => void;
  signal?: AbortSignal;
}

export async function analyzeRequirements(opts: AnalyzeOptions): Promise<void> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ requirements: opts.requirements }),
    signal: opts.signal,
  });
  console.log('API response:', response);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error ?? `Server error: ${response.status}`);
  }

  if (!response.body) throw new Error('No response body');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    // Split on double newlines (SSE event boundary)
    const parts = buffer.split('\n\n');
    buffer = parts.pop() ?? '';
    console.log('Received chunk:', parts);

    for (const part of parts) {
      for (const line of part.split('\n')) {
        if (!line.startsWith('data: ')) continue;
        const raw = line.slice(6).trim();
        if (raw === '[DONE]') return;
        try {
          const event = JSON.parse(raw) as { type: string; payload: unknown };
          switch (event.type) {
            case 'status':
              opts.onStatus((event.payload as { message: string }).message);
              break;
            case 'chunk':
              opts.onChunk((event.payload as { text: string }).text);
              break;
            case 'result':
              opts.onResult((event.payload as { data: unknown }).data);
              break;
            case 'error':
              opts.onError((event.payload as { message: string }).message);
              break;
          }
        } catch {
          // skip malformed lines
        }
      }
    }
  }
}
