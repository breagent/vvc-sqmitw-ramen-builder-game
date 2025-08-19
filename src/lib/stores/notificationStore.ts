import { create } from 'zustand';
import { Notification, Achievement } from '../types';

interface NotificationState {
  notifications: Notification[];
  activeAchievement: Achievement | null;
  
  // Actions
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  removeNotification: (id: string) => void;
  showAchievement: (achievement: Achievement) => void;
  hideAchievement: () => void;
  markAsRead: (id: string) => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  activeAchievement: null,
  
  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: new Date(),
      read: false
    };
    
    set((state) => ({
      notifications: [newNotification, ...state.notifications].slice(0, 10) // Keep max 10 notifications
    }));
    
    // Auto-remove after 5 seconds for certain types
    if (notification.type === 'info' || notification.type === 'vote') {
      setTimeout(() => {
        set((state) => ({
          notifications: state.notifications.filter(n => n.id !== newNotification.id)
        }));
      }, 5000);
    }
  },
  
  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },
  
  showAchievement: (achievement) => {
    set({ activeAchievement: achievement });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      set({ activeAchievement: null });
    }, 5000);
  },
  
  hideAchievement: () => {
    set({ activeAchievement: null });
  },
  
  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      )
    }));
  },
  
  clearAll: () => {
    set({ notifications: [] });
  }
}));