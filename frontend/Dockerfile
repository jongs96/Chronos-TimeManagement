FROM node:20-alpine

WORKDIR /app

# Install dependencies based on package.json
COPY package*.json ./
RUN npm install

# Copy source code (though volumes will override this in dev)
COPY . .

# Expose port
EXPOSE 3000

# Start development server
CMD ["npm", "run", "dev"]
