/**
 * Darnix Private Chat System - Core Logic
 */

const STORAGE_KEYS = {
    USERS: 'darnix_users',
    MESSAGES: 'darnix_messages',
    CURRENT_USER: 'darnix_current_user'
};

const DEFAULT_ADMIN = {
    id: 'admin-001',
    name: 'Darnix Admin',
    regNumber: 'ADMIN-001',
    role: 'admin'
};

const Storage = {
    getUsers: () => {
        const users = localStorage.getItem(STORAGE_KEYS.USERS);
        if (!users) {
            const initial = [DEFAULT_ADMIN];
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(users);
    },

    saveUser: (user) => {
        const users = Storage.getUsers();
        const idx = users.findIndex(u => u.regNumber === user.regNumber);
        if (idx >= 0) users[idx] = user;
        else users.push(user);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    },

    getMessages: () => {
        const msgs = localStorage.getItem(STORAGE_KEYS.MESSAGES);
        return msgs ? JSON.parse(msgs) : [];
    },

    saveMessage: (msg) => {
        const msgs = Storage.getMessages();
        msgs.push(msg);
        localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(msgs));
    },

    getCurrentUser: () => {
        const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        return user ? JSON.parse(user) : null;
    },

    setCurrentUser: (user) => {
        if (user) localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        else localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    },

    logout: () => {
        Storage.setCurrentUser(null);
        window.location.href = 'index.html';
    }
};

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').then(reg => {
            console.log('SW Registered');
        }).catch(err => {
            console.log('SW Registration failed', err);
        });
    });
}
