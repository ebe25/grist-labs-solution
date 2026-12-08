FROM node:22-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY simple_comparison.js ./
CMD ["node", "simple_comparison.js", "/frames"]
