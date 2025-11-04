# DEV PHASE
FROM node:22.20.0-alpine3.20
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Prisma generate ensures client is ready
RUN npx prisma generate

# Default to dev mode
CMD ["npm", "run", "dev"]
