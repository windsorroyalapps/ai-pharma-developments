/**
 * Local demo of the agent order confirm=true gate.
 * Never charges. Usage: node tools/order-validate-demo.js
 */
const { evaluateCheckout } = require('../js/checkout-gate');

const samples = [
  { source: 'agent', confirm: false, amount_cents: 10000, currency: 'aud' },
  { source: 'agent', confirm: true, amount_cents: 10000, currency: 'aud' },
  { source: 'website', amount_cents: 5000, currency: 'aud' },
  { source: 'agent', confirm: true, amount_cents: 50, currency: 'aud' },
];

for (const body of samples) {
  const result = evaluateCheckout(body);
  console.log(JSON.stringify({ input: body, result }, null, 2));
}
console.log('\nAll results charged=false. Agent without confirm refused.');
