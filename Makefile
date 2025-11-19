.PHONY: help install dev build start clean test lint type-check docker-build docker-run docker-stop

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-20s %s\n", $$1, $$2}'

install: ## Install dependencies
	npm install

dev: ## Run development server
	npm run dev

build: ## Build for production
	npm run build

start: ## Start production server
	npm start

clean: ## Clean build artifacts and dependencies
	rm -rf .next node_modules

test: ## Run tests
	npm test

lint: ## Run linter
	npm run lint

type-check: ## Run TypeScript type checking
	npm run type-check

docker-build: ## Build Docker image
	docker build -t currency-converter:latest .

docker-run: ## Run Docker container
	docker run -p 3000:3000 --env-file .env currency-converter:latest

docker-stop: ## Stop Docker container
	docker stop $$(docker ps -q --filter ancestor=currency-converter:latest)

docker-compose-up: ## Start with docker-compose
	docker-compose up -d

docker-compose-down: ## Stop docker-compose
	docker-compose down
