import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const pollRef = useRef(null);

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data || []);
      setUnreadCount(res.unreadCount || 0);
    } catch (e) {
      console.warn('Notification fetch error:', e.message);
    }
  }, [user]);

  const generateReminders = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.post('/notifications/generate');
      setNotifications(res.data || []);
      setUnreadCount(res.unreadCount || 0);
    } catch (e) {
      console.warn('Generate reminders error:', e.message);
    }
  }, [user]);

  const addWeatherNotification = useCallback(async (weatherMain, city) => {
    if (!user) return;
    try {
      const res = await api.post('/notifications/weather', { weatherMain, city });
      if (res.data && !res.duplicate) {
        setNotifications((prev) => [res.data, ...prev]);
        setUnreadCount((c) => c + 1);
      }
    } catch (e) {
      console.warn('Weather notification error:', e.message);
    }
  }, [user]);

  const markRead = useCallback(async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch (e) {}
  }, []);

  const markAllRead = useCallback(async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (e) {}
  }, []);

  const deleteNotification = useCallback(async (id) => {
    try {
      await api.delete(`/notifications/${id}`);
      const wasUnread = notifications.find((n) => n._id === id && !n.read);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
      if (wasUnread) setUnreadCount((c) => Math.max(0, c - 1));
    } catch (e) {}
  }, [notifications]);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      generateReminders();
      pollRef.current = setInterval(fetchNotifications, 60000);
    } else {
      setNotifications([]);
      setUnreadCount(0);
      if (pollRef.current) clearInterval(pollRef.current);
    }
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, [user]);

  return (
    <NotificationContext.Provider value={{
      notifications, unreadCount,
      fetchNotifications, generateReminders, addWeatherNotification,
      markRead, markAllRead, deleteNotification,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be inside NotificationProvider');
  return ctx;
};
