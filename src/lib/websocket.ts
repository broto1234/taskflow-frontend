
export type WebSocketEvent = {
  type:
    | 'welcome'
    | 'authenticate'
    | 'task.created'
    | 'task.updated'
    | 'task.deleted';
  data: unknown;
};

export function connectWebSocket(
  token: string,
  onEvent: (event: WebSocketEvent) => void
) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    throw new Error('API URL is not configured');
  }

  const WS_URL = API_URL.replace(/^http/, 'ws');

  let socket: WebSocket | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let reconnectDelay = 1000;
  let shouldReconnect = true;

  function connect() {
    if (!shouldReconnect) return;

    socket = new WebSocket(WS_URL);

    socket.addEventListener('open', () => {
      socket?.send(
        JSON.stringify({
          type: 'authenticate',
          data: { token },
        })
      );
    });

    socket.addEventListener('message', (event) => {
      try {
        const message: WebSocketEvent = JSON.parse(event.data);

        if (
          message.type === 'authenticate' &&
          (message.data as { success?: boolean }).success
        ) {
          reconnectDelay = 1000;
        }

        onEvent(message);
      } catch (error) {
        console.error('Invalid WebSocket message:', error);
      }
    });

    socket.addEventListener('close', (event) => {
      if (!shouldReconnect || event.code === 1008) {
        return;
      }

      reconnectTimer = setTimeout(() => {
        connect();
      }, reconnectDelay);

      reconnectDelay = Math.min(reconnectDelay * 2, 30000);
    });
  }

  connect();

  return {
    close() {
      shouldReconnect = false;

      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
      }

      socket?.close();
    },
  };
}