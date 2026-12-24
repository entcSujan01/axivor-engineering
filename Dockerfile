FROM node:22-alpine
WORKDIR /app
COPY . .
ARG VITE_WHATSAPP
ENV VITE_WHATSAPP=$VITE_WHATSAPP
RUN npm install --prefix client && npm run build --prefix client && npm install --omit=dev --prefix server && rm -rf client/node_modules
ENV NODE_ENV=production
EXPOSE 5000
USER node
CMD ["node","server/index.js"]
