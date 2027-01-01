import { randomBytes } from "node:crypto";
import { argon2Verify, argon2id } from "hash-wasm";

// WebAssembly, so there is no native binary to fail on a developer's machine or host.
export const hashPassword = (password: string) =>
  argon2id({
    password,
    salt: randomBytes(16),
    memorySize: 19_456, // KiB
    iterations: 2,
    parallelism: 1,
    hashLength: 32,
    outputType: "encoded",
  });

export const verifyPassword = (hash: string, password: string) => argon2Verify({ password, hash });
