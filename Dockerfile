# FROM node:22-alpine3.22 AS builder

# WORKDIR /app

# COPY package*.json ./

# RUN npm install

# COPY . .

# ENV PORT=3000

# EXPOSE 3000

# CMD [ "npm", "start"]
# minimal + works for Next.js 15
FROM node:22-alpine3.22

WORKDIR /app

# 1) install deps
COPY package*.json ./
RUN npm ci

# 2) copy code & build
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build && npm prune --omit=dev

# 3) run
ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000
CMD ["npm", "start"]
