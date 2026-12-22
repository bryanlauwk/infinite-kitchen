export interface HistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

// Keep legacy step results readable without forwarding privileged or obsolete roles.
export function normalizeHistory(history: readonly unknown[]): HistoryMessage[] {
  const messages: HistoryMessage[] = [];
  for (const value of history) {
    if (!value || typeof value !== 'object') continue;
    const item = value as { role?: unknown; content?: unknown; name?: unknown };
    if (typeof item.content !== 'string' || !item.content.trim()) continue;
    let role: HistoryMessage['role'];
    let content = item.content;
    if (item.role === 'function') {
      role = 'user';
      const method = typeof item.name === 'string' ? item.name : 'cooking step';
      content = `Result of ${method}: ${content}`;
    } else if (item.role === 'user' || item.role === 'assistant') {
      role = item.role;
    } else {
      continue;
    }
    const previous = messages[messages.length - 1];
    if (previous?.role === role) previous.content += `\n\n${content}`;
    else messages.push({ role, content });
  }
  return messages;
}