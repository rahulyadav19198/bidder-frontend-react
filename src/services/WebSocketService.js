import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;

/**
 * Connect for GLOBAL updates (schedules, system events)
 */
export const connectWebSocket = (onScheduleUpdate) => {
  if (stompClient && stompClient.connected) return;

  const socket = new SockJS(import.meta.env.REACT_APP_WS_URL || "http://localhost:8080/ws");

  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 5000,
    debug: () => {}
  });

  stompClient.onConnect = () => {
    console.log("Global WebSocket Connected");

    // Subscribe to global schedule updates
    if (onScheduleUpdate) {
      stompClient.subscribe("/topic/schedules", (msg) => {
        const data = JSON.parse(msg.body);
        onScheduleUpdate(data);
      });
    }
  };

  stompClient.onStompError = (frame) => {
    console.error("STOMP error:", frame);
  };

  stompClient.activate();
};

export const disconnectWebSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
    stompClient = null;
    console.log("Global WebSocket Disconnected");
  }
};

export const subscribeGlobalTopic = (topic, callback) => {
  if (!stompClient || !stompClient.connected) return;

  return stompClient.subscribe(topic, (msg) => {
    callback(JSON.parse(msg.body));
  });
};