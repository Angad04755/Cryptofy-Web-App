import { store } from "../redux/store";
import { setLivePrices } from "../redux/slices/livePriceSlice";

export const websocket = () => {
  const socket = new WebSocket(
    "wss://stream.binance.com:9443/stream?streams=%21miniTicker@arr"
  );

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data).data;

    store.dispatch(setLivePrices(data));
  };

  socket.onerror = (error) => {
    console.error("WebSocket error:", error);
  };

  return () => 
    socket.close();
};