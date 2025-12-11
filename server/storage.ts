import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { users, type User, type InsertUser } from "@shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
});

const db = drizzle({ client: pool });

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  verifyPassword(user: User, password: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(insertUser.password, saltRounds);
    
    const [user] = await db.insert(users).values({
      name: insertUser.name,
      email: insertUser.email,
      passwordHash,
      phone: insertUser.phone,
      role: insertUser.role as "client" | "provider" | "admin",
    }).returning();
    
    return user;
  }

  async verifyPassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }
}

export const storage = new DatabaseStorage();
