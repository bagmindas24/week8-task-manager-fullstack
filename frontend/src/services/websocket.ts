let socket: WebSocket | null = null;

export const connectWebSocket = (onMessage: () => void) => {
  socket = new WebSocket(import.meta.env.VITE_WS_URL);

  socket.onopen = () => {
    console.log("WebSocket connected");
  };

  socket.onmessage = () => {
    onMessage();
  };

  socket.onerror = (err) => {
    console.error("WebSocket error", err);
  };
};