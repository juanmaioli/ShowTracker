FROM oven/bun:1-alpine

WORKDIR /app

COPY package.json bun.lock ./

# Instalar dependencias de producción
RUN bun install --frozen-lockfile --production

# Copiar código fuente
COPY . .

# Crear directorio para la base de datos SQLite
RUN mkdir -p db

ENV PORT=3000
ENV NODE_ENV=production

EXPOSE 3000

CMD ["bun", "app.js"]
