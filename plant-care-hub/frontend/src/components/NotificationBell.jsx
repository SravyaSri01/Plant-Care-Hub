import React, { useState, useRef, useEffect } from 'react';
import { Bell, X, Check, CheckCheck, Trash2, AlertCircle, Info, AlertTriangle, Loader } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

const TYPE_STYLES = {
  alert:   { bg: 'bg-red-50',    dot: 'bg-red-500',    icon: AlertCircle,   text: 'text-red-600' },
  warning: { bg: 'bg-amber-50',  dot: 'bg-amber-500',  icon: AlertTriangle, text: 'text-amber-600' },
  info:    { bg: 'bg-blue-50',   dot: 'bg-blue-500',   icon: Info,          text: 'text-blue-600' },
  success: { bg: 'bg-emerald-50',dot: 'bg-emerald-500',icon: Check,         text: 'text-emerald-600' },
};

function timeAgo(date) {
  const secs = Math.floor((Date.now() - new Date(date)) / 1000);
  if (secs < 60) return 'just now';
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  return `${Math.floor(secs / 86400)}d ago`;
}

export default function NotificationBell() {
  const { notifications, unreadCount, markRead, markAllRead, deleteNotification, generateReminders } = useNotifications();
  const [open, setOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const ref = useRef();

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await generateReminders();
    setRefreshing(false);
  };

  return (
    <div className="relative" ref={ref}>
      {/* Bell button */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-xl border border-stone-200 hover:bg-stone-50 transition-all"
        aria-label="Notifications"
      >
        <Bell size={17} className={unreadCount > 0 ? 'text-emerald-700' : 'text-stone-500'} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none animate-pulse-slow">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white/95 backdrop-blur-md border border-stone-100 rounded-2xl shadow-2xl z-50 animate-slide-up overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100">
            <div className="flex items-center gap-2">
              <Bell size={15} className="text-emerald-700" />
              <span className="font-medium text-stone-800 text-sm">Notifications</span>
              {unreadCount > 0 && (
                <span className="bg-red-100 text-red-600 text-xs px-1.5 py-0.5 rounded-full font-medium">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="text-xs text-emerald-600 hover:text-emerald-800 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-emerald-50 transition-colors">
                  <CheckCheck size={12} /> All read
                </button>
              )}
              <button onClick={handleRefresh} disabled={refreshing} className="p-1.5 hover:bg-stone-50 rounded-lg transition-colors">
                <Loader size={13} className={`text-stone-400 ${refreshing ? 'animate-spin' : ''}`} />
              </button>
              <button onClick={() => setOpen(false)} className="p-1.5 hover:bg-stone-50 rounded-lg transition-colors">
                <X size={13} className="text-stone-400" />
              </button>
            </div>
          </div>

          {/* Notification list */}
          <div className="overflow-y-auto max-h-80">
            {notifications.length === 0 ? (
              <div className="py-12 text-center">
                <Bell size={32} className="text-stone-200 mx-auto mb-3" />
                <p className="text-stone-400 text-sm">No notifications yet</p>
                <button onClick={handleRefresh} className="mt-3 text-xs text-emerald-600 hover:underline">
                  Check plant health
                </button>
              </div>
            ) : (
              notifications.map((n) => {
                const style = TYPE_STYLES[n.type] || TYPE_STYLES.info;
                const Icon = style.icon;
                return (
                  <div
                    key={n._id}
                    className={`flex items-start gap-3 px-4 py-3 border-b border-stone-50 hover:bg-stone-50/50 transition-colors cursor-pointer ${!n.read ? 'bg-blue-50/30' : ''}`}
                    onClick={() => !n.read && markRead(n._id)}
                  >
                    {/* Type icon */}
                    <div className={`w-8 h-8 rounded-xl ${style.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon size={14} className={style.text} />
                    </div>
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-xs font-semibold ${!n.read ? 'text-stone-800' : 'text-stone-600'} leading-tight`}>
                          {n.title}
                        </p>
                        {!n.read && <div className={`w-2 h-2 rounded-full ${style.dot} flex-shrink-0 mt-1`} />}
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">{n.message}</p>
                      <p className="text-[10px] text-stone-300 mt-1">{timeAgo(n.createdAt)}</p>
                    </div>
                    {/* Delete */}
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteNotification(n._id); }}
                      className="p-1 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={11} className="text-stone-300 hover:text-red-400" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-4 py-2.5 border-t border-stone-50 flex justify-between items-center">
              <span className="text-[11px] text-stone-300">{notifications.length} total</span>
              <button onClick={handleRefresh} disabled={refreshing}
                className="text-xs text-emerald-600 hover:text-emerald-800 flex items-center gap-1 transition-colors">
                <Loader size={11} className={refreshing ? 'animate-spin' : ''} /> Refresh
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
