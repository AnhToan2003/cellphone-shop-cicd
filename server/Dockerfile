FROM node:22-alpine

WORKDIR /app

COPY server/package.json server/package-lock.json ./server/

RUN npm ci --prefix ./server --omit=dev

COPY server ./server

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

CMD ["npm", "--prefix", "server", "start"]
