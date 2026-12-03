import { MongoMemoryServer } from "mongodb-memory-server";

let server: MongoMemoryServer | undefined;

/**
 * One MongoDB instance for the whole test run.
 *
 * Vitest isolates test files in separate processes. Letting each file start
 * its own mongod on the same port races with the previous file's shutdown on
 * faster machines, which surfaces as "interrupted at shutdown" / ECONNREFUSED.
 * Starting it once here removes that race; `vitest.config.ts` points every
 * worker at the same fixed port.
 */
export async function setup(): Promise<void> {
  server = await MongoMemoryServer.create({
    instance: { ip: "127.0.0.1", port: 27118 },
  });
}

export async function teardown(): Promise<void> {
  await server?.stop();
}
