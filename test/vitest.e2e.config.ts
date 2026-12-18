import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    root: '.',
    include: ['test/**/*.e2e-spec.ts'],
    // E2E specs share one PostgreSQL instance and the seeder truncates tables,
    // so files must not run concurrently. Replaces Jest's `--runInBand`.
    fileParallelism: false,
    env: {
      NODE_ENV: 'test',
      DATABASE_URL:
        process.env.DATABASE_URL ??
        'postgresql://postgres:password@localhost:5433/nestjs_prisma_sample?schema=public',
    },
  },
});
