FROM node:20-alpine
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./
RUN npm install --frozen-lockfile || npm install

# Copy source code (used as base; overridden by volume mount in dev)
COPY . .

# Copy prisma schema so generate can run at startup
COPY prisma ./prisma

# Expose port
EXPOSE 3000

# Default command (overridden by docker-compose)
CMD ["npm", "run", "dev"]