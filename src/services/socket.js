import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;

/**
 * Connect for ROOM level events (bids, winner, timer)
 */
export const connectSocket = (onConnected) => {
  if (stompClient && stompClient.connected) return;

  const socket = new SockJS(import.meta.env.REACT_APP_WS_URL || "http://localhost:8080/ws");

  stompClient = new Client({
    webSocketFactory: () => socket,
    debug: () => {}
  });

  stompClient.onConnect = () => {
    console.log("Auction Socket Connected");
    if (onConnected) onConnected(stompClient);
  };

  stompClient.onStompError = (frame) => {
    console.error("STOMP error:", frame);
  };

  stompClient.activate();
};

export const disconnectSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
    stompClient = null;
    console.log("🔌 Auction Socket Disconnected");
  }
};

export const subscribeTopic = (topic, callback) => {
  if (!stompClient || !stompClient.connected) {
    console.warn("Socket not connected");
    return;
  }

  return stompClient.subscribe(topic, (msg) => {
    callback(JSON.parse(msg.body));
  });
};