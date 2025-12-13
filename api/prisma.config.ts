import 'dotenv/config'
import { defineConfig, env } from '@prisma/config'

const databaseUrl = env('DATABASE_URL')

export default defineConfig({
  schema: './prisma/schema.prisma',
  datasource: {
    url: databaseUrl,
  },
})
