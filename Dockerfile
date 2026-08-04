# Build stage
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /app

# Install dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# Build the app
COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN pnpm build

# Production stage
FROM node:22-alpine AS runtime
RUN corepack enable
ENV NODE_ENV=production
WORKDIR /app

# Install production dependencies only
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod --ignore-scripts

# Copy compiled output
COPY --from=build /app/dist ./dist

# Expose the app port
EXPOSE 3000

CMD ["node", "dist/index.js"]