import { showHUD, LaunchProps, getPreferenceValues } from "@raycast/api";

const DEFAULT_PORT = 8789;

interface Preferences {
  port?: string;
}

function getPort(): number {
  const { port } = getPreferenceValues<Preferences>();
  if (port) {
    const n = Number(port);
    if (Number.isFinite(n) && n > 0 && n < 65536) return n;
  }
  return DEFAULT_PORT;
}

export default async function Command(props: LaunchProps<{ arguments: { message: string } }>) {
  const { message } = props.arguments;

  if (!message.trim()) {
    await showHUD("⚠️ Empty message");
    return;
  }

  const port = getPort();

  try {
    const res = await fetch(`http://localhost:${port}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message.trim() }),
    });

    if (res.ok) {
      await showHUD("✅ Sent to pi");
    } else {
      const body = await res.json().catch(() => ({}));
      const err = (body as { error?: string }).error ?? `HTTP ${res.status}`;
      await showHUD(`⚠️ ${err}`);
    }
  } catch {
    await showHUD("⚠️ Pi bridge not running — use /bridge start");
  }
}
