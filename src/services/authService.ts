import { env } from '../config/env';
import { generateId } from '../utils/ids';
import type { AuthResponse, LoginCredentials, SignupCredentials, User } from '../types/auth';

// ─── Mock Auth Service ──────────────────────────────────────────
// Simulates backend auth using localStorage.
// In V2, replace these functions with real API calls via ../services/api.ts

const USERS_KEY = `${env.STORAGE_PREFIX}users`;

interface StoredUser extends User {
    password: string;
}

const getStoredUsers = (): StoredUser[] => {
    try {
        const raw = localStorage.getItem(USERS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};

const saveStoredUsers = (users: StoredUser[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Simulate JWT token creation (base64 encoded payload)
const createMockToken = (user: User): string => {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(
        JSON.stringify({
            sub: user.id,
            email: user.email,
            name: user.name,
            iat: Date.now(),
            exp: Date.now() + 24 * 60 * 60 * 1000, // 24h
        })
    );
    const signature = btoa('mock-signature');
    return `${header}.${payload}.${signature}`;
};

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── Public API ─────────────────────────────────────────────────

export const authService = {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        await delay(600); // Simulate network

        const users = getStoredUsers();
        const user = users.find(
            (u) => u.email === credentials.email && u.password === credentials.password
        );

        if (!user) {
            throw new Error('Invalid email or password');
        }

        const { password: _, ...userWithoutPassword } = user;
        const token = createMockToken(userWithoutPassword);

        // Persist
        localStorage.setItem(env.TOKEN_KEY, token);
        localStorage.setItem(env.USER_KEY, JSON.stringify(userWithoutPassword));

        return { user: userWithoutPassword, token };
    },

    async signup(credentials: SignupCredentials): Promise<AuthResponse> {
        await delay(800); // Simulate network

        const users = getStoredUsers();

        // Check if email already exists
        if (users.some((u) => u.email === credentials.email)) {
            throw new Error('An account with this email already exists');
        }

        const newUser: StoredUser = {
            id: generateId(),
            email: credentials.email,
            name: credentials.name,
            password: credentials.password,
            createdAt: new Date().toISOString(),
        };

        saveStoredUsers([...users, newUser]);

        const { password: _, ...userWithoutPassword } = newUser;
        const token = createMockToken(userWithoutPassword);

        // Persist
        localStorage.setItem(env.TOKEN_KEY, token);
        localStorage.setItem(env.USER_KEY, JSON.stringify(userWithoutPassword));

        return { user: userWithoutPassword, token };
    },

    async logout(): Promise<void> {
        localStorage.removeItem(env.TOKEN_KEY);
        localStorage.removeItem(env.USER_KEY);
    },

    getPersistedAuth(): { user: User; token: string } | null {
        try {
            const token = localStorage.getItem(env.TOKEN_KEY);
            const userRaw = localStorage.getItem(env.USER_KEY);
            if (!token || !userRaw) return null;

            // Check mock token expiry
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.exp < Date.now()) {
                localStorage.removeItem(env.TOKEN_KEY);
                localStorage.removeItem(env.USER_KEY);
                return null;
            }

            return { user: JSON.parse(userRaw), token };
        } catch {
            return null;
        }
    },
};
