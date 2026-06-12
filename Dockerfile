# Standard official Microsoft Playwright runtime image Node 20 LTS
FROM mcr.microsoft.com/playwright:v1.44.0-jammy

# Create directory for the enterprise suite configuration
WORKDIR /app

# Copy package dependencies definitions
COPY package*.json ./

# Install all required dependencies including dev dependencies
RUN npm ci

# Copy the framework files to workspace
COPY . .

# Note: Playwright browsers are pre-installed in the base image,
# but if you need specific browser engines, verify installation
RUN npx playwright install

# By default, run STAGE regression checks
CMD ["npm", "run", "test:stage"]
