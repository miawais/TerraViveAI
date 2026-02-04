import fs from "fs";
import path from "path";
import crypto from "crypto";

export interface User {
  id: string;
  email: string;
  name?: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

let cache: User[] | null = null;

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadUsers(): User[] {
  if (cache) return cache;
  try {
    if (!fs.existsSync(USERS_FILE)) {
      cache = [];
      return cache;
    }
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as User[];
    cache = Array.isArray(parsed) ? parsed : [];
    return cache;
  } catch {
    cache = [];
    return cache;
  }
}

function saveUsers(users: User[]) {
  ensureDataDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
  cache = users;
}

export function findUserByEmail(email: string): User | undefined {
  const users = loadUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  const users = loadUsers();
  return users.find((u) => u.id === id);
}

export function createUser(input: { email: string; name?: string; password: string }): User {
  const users = loadUsers();
  if (findUserByEmail(input.email)) {
    throw new Error("User with this email already exists.");
  }
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = hashPassword(input.password, salt);
  const now = new Date().toISOString();
  const user: User = {
    id: crypto.randomUUID(),
    email: input.email,
    name: input.name,
    passwordHash: hash,
    passwordSalt: salt,
    createdAt: now,
  };
  users.push(user);
  saveUsers(users);
  return user;
}

export function hashPassword(password: string, salt: string): string {
  const derived = crypto.scryptSync(password, salt, 64);
  return derived.toString("hex");
}

export function verifyPassword(password: string, user: User): boolean {
  const hash = hashPassword(password, user.passwordSalt);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(user.passwordHash, "hex"));
}

