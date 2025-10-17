/**
 * WebSocket Context
 * Provides real-time communication functionality
 */

import { createContext, useContext, useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { ENV } from '../config';

const WebSocketContext = createContext();

const RECONNECT_INTERVAL = 3000;
const MAX_RECONNECT_ATTEMPTS = 5;

export const WebSocketProvider = ({ 
  children, 
  url = ENV.WEBSOCKET_URL || 'ws://localhost:3000',
  autoConnect = true,
}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);
  const [lastMessage, setLastMessage] = useState(null);
  
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const eventHandlersRef = useRef({});

  // Connect to WebSocket
  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      console.log('WebSocket already connected');
      return;
    }

    try {
      wsRef.current = new WebSocket(url);

      wsRef.current.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        setReconnectAttempts(0);
      };

      wsRef.current.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);

        // Attempt to reconnect
        if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log(`Reconnecting... Attempt ${reconnectAttempts + 1}`);
            setReconnectAttempts((prev) => prev + 1);
            connect();
          }, RECONNECT_INTERVAL);
        }
      };

      wsRef.current.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          setLastMessage(data);

          // Trigger registered event handlers
          const eventType = data.type || data.event;
          if (eventType && eventHandlersRef.current[eventType]) {
            eventHandlersRef.current[eventType].forEach((handler) => {
              handler(data);
            });
          }

          // Trigger global handlers
          if (eventHandlersRef.current['*']) {
            eventHandlersRef.current['*'].forEach((handler) => {
              handler(data);
            });
          }
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
    }
  }, [url, reconnectAttempts]);

  // Disconnect from WebSocket
  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    
    setIsConnected(false);
    setReconnectAttempts(0);
  }, []);

  // Send message through WebSocket
  const send = useCallback((data) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      const message = typeof data === 'string' ? data : JSON.stringify(data);
      wsRef.current.send(message);
      return true;
    } else {
      console.warn('WebSocket is not connected');
      return false;
    }
  }, []);

  // Subscribe to specific event type
  const on = useCallback((eventType, handler) => {
    if (!eventHandlersRef.current[eventType]) {
      eventHandlersRef.current[eventType] = [];
    }
    eventHandlersRef.current[eventType].push(handler);

    // Return unsubscribe function
    return () => {
      eventHandlersRef.current[eventType] = eventHandlersRef.current[eventType].filter(
        (h) => h !== handler
      );
    };
  }, []);

  // Unsubscribe from event type
  const off = useCallback((eventType, handler) => {
    if (eventHandlersRef.current[eventType]) {
      eventHandlersRef.current[eventType] = eventHandlersRef.current[eventType].filter(
        (h) => h !== handler
      );
    }
  }, []);

  // Auto-connect on mount
  useEffect(() => {
    if (autoConnect) {
      connect();
    }

    return () => {
      disconnect();
    };
  }, [autoConnect, connect, disconnect]);

  const value = useMemo(
    () => ({
      isConnected,
      reconnectAttempts,
      lastMessage,
      connect,
      disconnect,
      send,
      on,
      off,
    }),
    [isConnected, reconnectAttempts, lastMessage, connect, disconnect, send, on, off]
  );

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
};

// Hook to use WebSocket
export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within WebSocketProvider');
  }
  return context;
};

// Hook to subscribe to specific events
export const useWebSocketEvent = (eventType, handler) => {
  const { on } = useWebSocket();

  useEffect(() => {
    const unsubscribe = on(eventType, handler);
    return unsubscribe;
  }, [eventType, handler, on]);
};

export default WebSocketContext;

