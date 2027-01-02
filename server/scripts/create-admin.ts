// Creates the first admin, or resets that account's password if the email already exists.
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { loadConfig } from "../src/config.js";
import { createDb } from "../src/lib/db.js";
import { hashPassword } from "../src/modules/auth/password.js";

let hidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});
const rl = createInterface({ input: process.stdin, output, terminal: true });

const ask = (question: string, secret = false) =>
  new Promise<string>((resolve) => {
    rl.question(question, (answer) => {
      if (secret) process.stdout.write("\n");
      hidden = false;
      resolve(answer.trim());
    });
    hidden = secret;
  });

const name = await ask("Name: ");
const email = (await ask("Email: ")).toLowerCase();
const password = await ask("Password (12+ characters, hidden): ", true);
const repeat = await ask("Repeat password: ", true);
rl.close();

if (!name || !email.includes("@") || password.length < 12 || password !== repeat) {
  console.error("Nothing saved: check the name and email, and use matching passwords of 12+ characters.");
  process.exit(1);
}

const db = createDb(loadConfig().DATABASE_URL);
const data = { name, passwordHash: await hashPassword(password), role: "admin", isActive: true };
const user = await db.user.upsert({ where: { email }, create: { email, ...data }, update: data });
await db.session.deleteMany({ where: { userId: user.id } });
await db.$disconnect();
console.log(`Admin ready: ${email}`);
