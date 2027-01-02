import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import pg from "pg";

const main = new URL(process.env.DATABASE_URL);
main.host = main.host.replace("-pooler", "");
if (main.searchParams.has("sslmode")) main.searchParams.set("sslmode", "verify-full");

const test = new URL(main);
test.pathname = "/csec_test";
if (main.pathname === test.pathname) throw new Error("DATABASE_URL already points at csec_test. Stop.");

const client = new pg.Client({ connectionString: main.href });
await client.connect();
const found = await client.query("select 1 from pg_database where datname = 'csec_test'");
if (!found.rowCount) await client.query("create database csec_test");
await client.end();

let env = readFileSync(".env", "utf8");
for (const [key, url] of [["DATABASE_URL", main], ["TEST_DATABASE_URL", test]]) {
  const line = new RegExp(`^${key}=.*$`, "m");
  env = line.test(env) ? env.replace(line, () => `${key}=${url.href}`) : `${env.trimEnd()}\n${key}=${url.href}\n`;
}
writeFileSync(".env", env);

// Create the tables in the test database.
execSync("npx prisma migrate deploy", { stdio: "inherit", env: { ...process.env, DATABASE_URL: test.href } });
console.log("Test database ready.");