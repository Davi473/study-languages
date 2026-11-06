FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/package.json ./
COPY --from=builder /app/server.js ./
COPY --from=builder /app/anki-chunks-a1-b1.csv ./
COPY --from=builder /app/deutsch-flashcards-deluxe-a1-b1.txt ./
COPY --from=builder /app/deutsch-flashcards-deluxe-a0-b1.txt ./
COPY --from=builder /app/progress.json ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/ssl ./ssl

ENV PORT=443
ENV HTTP_PORT=80

EXPOSE 80 443

CMD ["node", "server.js"]
