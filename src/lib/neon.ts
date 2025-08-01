import { neon } from '@neondatabase/serverless';
const DATABASE_URL = import.meta.env.VITE_DATABASE_URL;
if (!import.meta.env.VITE_DATABASE_URL) {
  throw new Error('VITE_DATABASE_URL is not set in environment variables');
}

export const sql = neon(import.meta.env.VITE_DATABASE_URL);

// Database initialization - create tables if they don't exist
export const initializeDatabase = async () => {
  try {
    // Create users table
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(255),
        avatar_url TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        email_verified BOOLEAN DEFAULT FALSE,
        last_login TIMESTAMP WITH TIME ZONE
      )
    `;

    // Create sessions table  
    await sql`
      CREATE TABLE IF NOT EXISTS sessions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        token VARCHAR(500) UNIQUE NOT NULL,
        expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        user_agent TEXT,
        ip_address INET
      )
    `;

    // Create simulations table
    await sql`
      CREATE TABLE IF NOT EXISTS simulations (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        case_type VARCHAR(100) NOT NULL,
        status VARCHAR(50) DEFAULT 'draft',
        config JSONB,
        results JSONB,
        persona_count INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    console.log('Database tables initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// User management functions
export const createUser = async (email: string, passwordHash: string, fullName?: string) => {
  try {
    const result = await sql`
      INSERT INTO users (email, password_hash, full_name)
      VALUES (${email}, ${passwordHash}, ${fullName})
      RETURNING id, email, full_name, created_at, email_verified
    `;
    return result[0];
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const getUserByEmail = async (email: string) => {
  try {
    const result = await sql`
      SELECT id, email, password_hash, full_name, avatar_url, email_verified, last_login
      FROM users 
      WHERE email = ${email}
    `;
    return result[0] || null;
  } catch (error) {
    console.error('Error getting user by email:', error);
    throw error;
  }
};

export const getUserById = async (userId: number) => {
  try {
    const result = await sql`
      SELECT id, email, full_name, avatar_url, email_verified, created_at, last_login
      FROM users 
      WHERE id = ${userId}
    `;
    return result[0] || null;
  } catch (error) {
    console.error('Error getting user by ID:', error);
    throw error;
  }
};

export const updateUserLastLogin = async (userId: number) => {
  try {
    await sql`
      UPDATE users 
      SET last_login = NOW(), updated_at = NOW()
      WHERE id = ${userId}
    `;
  } catch (error) {
    console.error('Error updating user last login:', error);
  }
};

// Session management functions
export const createSession = async (userId: number, token: string, expiresAt: Date, userAgent?: string, ipAddress?: string) => {
  try {
    const result = await sql`
      INSERT INTO sessions (user_id, token, expires_at, user_agent, ip_address)
      VALUES (${userId}, ${token}, ${expiresAt.toISOString()}, ${userAgent}, ${ipAddress})
      RETURNING id, token, expires_at
    `;
    return result[0];
  } catch (error) {
    console.error('Error creating session:', error);
    throw error;
  }
};

export const getSessionByToken = async (token: string) => {
  try {
    const result = await sql`
      SELECT s.id, s.user_id, s.token, s.expires_at, u.email, u.full_name, u.avatar_url
      FROM sessions s
      JOIN users u ON s.user_id = u.id
      WHERE s.token = ${token} AND s.expires_at > NOW()
    `;
    return result[0] || null;
  } catch (error) {
    console.error('Error getting session by token:', error);
    throw error;
  }
};

export const deleteSession = async (token: string) => {
  try {
    await sql`
      DELETE FROM sessions 
      WHERE token = ${token}
    `;
  } catch (error) {
    console.error('Error deleting session:', error);
  }
};

export const deleteExpiredSessions = async () => {
  try {
    await sql`
      DELETE FROM sessions 
      WHERE expires_at < NOW()
    `;
  } catch (error) {
    console.error('Error deleting expired sessions:', error);
  }
};