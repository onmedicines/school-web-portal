
FROM node:22.21.1-alpine3.22
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Prisma generate ensures client is ready
RUN npx prisma generate

# Default to dev mode
CMD ["npm", "run", "dev"]
