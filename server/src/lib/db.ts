import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

export function createDb(connectionString: string) {
  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 10_000 });
  return new PrismaClient({ adapter });
}
