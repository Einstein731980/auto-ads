import { createHash, randomBytes, randomUUID, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { readJSON, writeJSON } from "./store";

const scrypt = promisify(scryptCb) as (p: string, s: Buffer, l: number) => Promise<Buffer>;

export type Business = {
  name: string;
  website: string;
  sector: string;
  offer: string;
  audience: string;
  countries: string;
  goal: string;
  monthlyBudget: string;
  tone: string;
  reportTime: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
  business?: Business;
  connections: { meta: "none" | "pending" | "connected"; google: "none" | "pending" | "connected" };
};

const emailKey = (email: string) =>
  `users/${createHash("sha256").update(email.trim().toLowerCase()).digest("hex")}.json`;

export async function findUserByEmail(email: string) {
  return readJSON<User>(emailKey(email));
}

export async function saveUser(user: User) {
  await writeJSON(emailKey(user.email), user);
}

async function hashPassword(pw: string) {
  const salt = randomBytes(16);
  const hash = await scrypt(pw, salt, 64);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

export async function verifyPassword(pw: string, stored: string) {
  const [saltHex, hashHex] = stored.split(":");
  const hash = await scrypt(pw, Buffer.from(saltHex, "hex"), 64);
  return timingSafeEqual(hash, Buffer.from(hashHex, "hex"));
}

export async function createUser(name: string, email: string, password: string) {
  const user: User = {
    id: randomUUID(),
    email: email.trim().toLowerCase(),
    name: name.trim(),
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
    connections: { meta: "none", google: "none" },
  };
  await saveUser(user);
  return user;
}
