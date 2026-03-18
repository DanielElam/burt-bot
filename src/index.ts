import * as signalR from '@microsoft/signalr';
import { MemoryPackHubProtocol } from './MemoryPackHubProtocol.js';
import { IGatewayEvent } from './memorypack/IGatewayEvent.js';
import { MessageCreated } from './memorypack/MessageCreated.js';
import { UpdateClanSubscriptions } from './memorypack/UpdateClanSubscriptions.js';
import { ClanSubscription } from './memorypack/ClanSubscription.js';
import { UpdatePresence } from './memorypack/UpdatePresence.js';
import { Presence } from './memorypack/Presence.js';
import { PresenceStatus } from './memorypack/PresenceStatus.js';
import type { Range } from './memorypack/Range.js';
import { Identify } from './memorypack/Identify.js';
import { GatewayIntents } from './memorypack/GatewayIntents.js';

// --- Config ---
const args = process.argv.slice(2);
const env = args.includes('--local') ? 'local' : 'beta';
const API_BASE = env === 'local' ? 'https://apptest.primrose.games' : 'https://app.primrose.games';

const BOT_TOKEN = process.env.BOT_TOKEN;
const CLAN_IDS = (process.env.CLAN_IDS ?? '').split(',').filter(Boolean);

console.log(`[burt-bot] Environment: ${env} (${API_BASE})`);

if (!BOT_TOKEN) {
  console.error('BOT_TOKEN env var is required');
  process.exit(1);
}

if (CLAN_IDS.length === 0) {
  console.error('CLAN_IDS env var is required (comma-separated clan IDs)');
  process.exit(1);
}

// --- API helpers ---
async function apiFetch(path: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    Authorization: `Bot ${BOT_TOKEN}`,
    ...(options.headers as Record<string, string>),
  };
  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${res.status}: ${text}`);
  }
  return res;
}

async function getMe(): Promise<{ userId: string; username: string }> {
  const res = await apiFetch('/api/Users/@me');
  const data = await res.json() as any;
  return data.user ?? data;
}

async function getGatewayToken(): Promise<{ url: string; authToken: string }> {
  const res = await apiFetch('/api/Gateway/Bot', { method: 'POST', body: '{}' });
  return res.json();
}

async function sendMessage(channelId: string, content: string) {
  await apiFetch(`/api/Channels/${channelId}/CreateMessage`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
}

// --- Bot ---
class BurtBot {
  private botUserId: string = '';
  private botUsername: string = '';
  private hub?: signalR.HubConnection;
  private subject?: signalR.Subject<IGatewayEvent>;
  private heartbeatInterval?: ReturnType<typeof setInterval>;

  async start() {
    // Get our own identity
    const me = await getMe();
    this.botUserId = me.userId;
    this.botUsername = me.username;
    console.log(`[burt-bot] Logged in as ${this.botUsername} (${this.botUserId})`);

    await this.connectGateway();
  }

  private async connectGateway() {
    // Get gateway URL and auth token
    const gateway = await getGatewayToken();

    // SignalR in Node/Bun sends access token as Bearer header, but server
    // expects it as a query parameter. Append it to the URL manually.
    const gatewayUrl = gateway.url
      .replace(/^wss:\/\//, 'https://').replace(/^ws:\/\//, 'http://');
    const gatewayUrlWithToken = `${gatewayUrl}?access_token=${encodeURIComponent(gateway.authToken)}`;
    this.hub = new signalR.HubConnectionBuilder()
      .withUrl(gatewayUrlWithToken, {
        transport: signalR.HttpTransportType.WebSockets,
        skipNegotiation: true,
      })
      .withHubProtocol(new MemoryPackHubProtocol())
      .build();

    this.hub.onclose((error) => {
      console.error('[burt-bot] Gateway connection closed', error);
      clearInterval(this.heartbeatInterval);
      this.reconnect();
    });

    this.hub.keepAliveIntervalInMilliseconds = 45_000;

    await this.hub.start();
    console.log('[burt-bot] Connected to gateway');

    // Heartbeat
    this.heartbeatInterval = setInterval(() => {
      this.hub!.send('Heartbeat');
    }, 15_000);

    // Set up bidirectional streams
    this.subject = new signalR.Subject<IGatewayEvent>();
    await this.hub.send('Tx', this.subject);
    this.subscribeToRx();

    // Identify with intents
    this.sendIdentify();

    // Send presence (online)
    this.sendPresenceOnline();

    // Subscribe to our channels
    this.subscribeToClanChannels();
  }

  private subscribeToRx() {
    this.hub!.stream<IGatewayEvent>('Rx').subscribe({
      next: (e) => this.handleEvent(e),
      complete: () => {
        console.log('[burt-bot] Rx stream completed');
      },
      error: (e) => {
        console.error('[burt-bot] Rx stream error', e);
      },
    });
  }

  private async handleEvent(e: IGatewayEvent) {
    console.log(`[burt-bot] Event received: ${e.constructor.name}`);
    if (e instanceof MessageCreated) {
      const msg = e.message;
      if (!msg) return;

      // Don't respond to our own messages
      if (msg.author?.userId === this.botUserId) return;

      // Check if we're mentioned
      const mentioned = msg.mentionUsers?.some((id) => id === this.botUserId);
      // Also check if the message content contains @<our username>
      const contentMention = msg.content?.includes(`<@${this.botUserId}>`);

      if (mentioned || contentMention) {
        console.log(
          `[burt-bot] Mentioned by ${msg.author?.username} in channel ${msg.channelId}: ${msg.content}`
        );
        try {
          await sendMessage(msg.channelId!, 'hello');
          console.log(`[burt-bot] Replied "hello" in ${msg.channelId}`);
        } catch (err) {
          console.error('[burt-bot] Failed to send reply:', err);
        }
      }
    }
  }

  private sendIdentify() {
    const identify = new Identify();
    identify.intents =
      GatewayIntents.ClanMessages |
      GatewayIntents.MessageContent |
      GatewayIntents.Clans;
    this.subject!.next(identify);
    console.log('[burt-bot] Sent Identify with intents');
  }

  private sendPresenceOnline() {
    const presence = new Presence();
    presence.statusOverride = PresenceStatus.Online;
    presence.updatedAt = new Date();
    presence.mobile = false;
    const updatePresence = new UpdatePresence();
    updatePresence.presence = presence;
    this.subject!.next(updatePresence);
    console.log('[burt-bot] Sent online presence');
  }

  private async subscribeToClanChannels() {
    const updateSub = new UpdateClanSubscriptions();
    updateSub.subscriptions = new Map();

    for (const clanId of CLAN_IDS) {
      try {
        // Fetch the clan's channels
        const res = await apiFetch(`/api/Clans/${clanId}/Channels`);
        const data = (await res.json()) as any;
        const channels: any[] = data.channels ?? data ?? [];

        const sub = new ClanSubscription();
        sub.messages = true;
        sub.typing = false;
        sub.presences = false;
        sub.activities = false;
        sub.threads = false;
        sub.channels = new Map<string | null, Range | null>();

        for (const ch of channels) {
          const chId = ch.channelId ?? ch.id;
          if (chId) {
            sub.channels.set(chId, { start: 0, end: 0 } as Range);
          }
        }
        // Empty string entry is required
        sub.channels.set('', { start: 0, end: 0 } as Range);

        updateSub.subscriptions.set(clanId, sub);
        console.log(`[burt-bot] Clan ${clanId}: ${sub.channels.size - 1} channel(s)`);
      } catch (err) {
        console.error(`[burt-bot] Failed to fetch channels for clan ${clanId}:`, err);
      }
    }

    this.subject!.next(updateSub);
    console.log(`[burt-bot] Subscribed to ${CLAN_IDS.length} clan(s)`);
  }

  private async reconnect() {
    console.log('[burt-bot] Reconnecting in 5s...');
    await new Promise((r) => setTimeout(r, 5000));
    try {
      await this.connectGateway();
    } catch (err) {
      console.error('[burt-bot] Reconnect failed:', err);
      this.reconnect();
    }
  }
}

// --- Run ---
const bot = new BurtBot();
bot.start().catch((err) => {
  console.error('[burt-bot] Fatal error:', err);
  process.exit(1);
});
