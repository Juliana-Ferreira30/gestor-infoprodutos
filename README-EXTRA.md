# Extras automáticos adicionados

Inclui:
- GitHub Actions para testes e deploy
- Jest unit test example and Playwright e2e example
- HTML email template for receipts
- scripts/generate-receipt.js (Puppeteer) to create PDF receipts
- scripts/deploy_to_vercel.sh for CLI-based deployment

## Running tests locally

Install dev dependencies for tests:
```
npm install --save-dev jest babel-jest @babel/core @babel/preset-env @playwright/test puppeteer
```

Run unit tests:
```
npm run test:unit
```

Run e2e (ensure app is running on localhost:3000):
```
npm run test:e2e
```

## Generating a receipt PDF
```
node scripts/generate-receipt.js ORD123 "Curso X" "cliente@example.com" "R$199,00"
```
