import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { createUser, getUserByEmail, getUserById, createSession, getSessionByToken, deleteSession, updateUserLastLogin } from './neon';

const JWT_SECRET = new TextEncoder().encode(
  import.meta.env.VITE_JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production'
);

export interface User {
  id: number;
  email: string;
  full_name?: string;
  avatar_url?: string;
  email_verified: boolean;
  created_at: string;
  last_login?: string;
}

export interface AuthSession {
  user: User;
  token: string;
  expires_at: string;
}

// Password utilities
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

// JWT utilities
export const createJWT = async (payload: any): Promise<string> => {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .setIssuedAt()
    .sign(JWT_SECRET);
};

export const verifyJWT = async (token: string): Promise<any> => {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    console.error('JWT verification failed:', error);
    return null;
  }
};

// Authentication functions
export const signUp = async (email: string, password: string, fullName?: string): Promise<AuthSession> => {
  try {
    // Check if user already exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Validate password strength
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const user = await createUser(email, passwordHash, fullName);

    // Create JWT token
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      type: 'access'
    };
    const token = await createJWT(tokenPayload);

    // Create session
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await createSession(user.id, token, expiresAt);

    return {
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        avatar_url: null,
        email_verified: user.email_verified,
        created_at: user.created_at,
      },
      token,
      expires_at: expiresAt.toISOString()
    };
  } catch (error) {
    console.error('Sign up error:', error);
    throw error;
  }
};

export const signIn = async (email: string, password: string): Promise<AuthSession> => {
  try {
    // Get user by email
    const user = await getUserByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // Update last login
    await updateUserLastLogin(user.id);

    // Create JWT token
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      type: 'access'
    };
    const token = await createJWT(tokenPayload);

    // Create session
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await createSession(user.id, token, expiresAt);

    return {
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        avatar_url: user.avatar_url,
        email_verified: user.email_verified,
        created_at: user.created_at,
        last_login: user.last_login
      },
      token,
      expires_at: expiresAt.toISOString()
    };
  } catch (error) {
    console.error('Sign in error:', error);
    throw error;
  }
};

export const signOut = async (token: string): Promise<void> => {
  try {
    await deleteSession(token);
  } catch (error) {
    console.error('Sign out error:', error);
    throw error;
  }
};

export const getCurrentUser = async (token: string): Promise<User | null> => {
  try {
    // Verify JWT token
    const payload = await verifyJWT(token);
    if (!payload || !payload.userId) {
      return null;
    }

    // Get session from database
    const session = await getSessionByToken(token);
    if (!session) {
      return null;
    }

    // Get fresh user data
    const user = await getUserById(session.user_id);
    if (!user) {
      return null;
    }

    return user;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
};

// Validation utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};