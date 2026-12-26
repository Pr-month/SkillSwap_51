FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm build

FROM node:22-alpine AS production

WORKDIR /app

COPY --from=build /app/package*.json ./

RUN npm ci

COPY --from=build /app/dist ./dist/