FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY server/ ./server/
COPY db/ ./db/
EXPOSE 3000
CMD ["node", "server/App.js"]
