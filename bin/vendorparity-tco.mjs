#!/usr/bin/env node
/**
 * Zero-dependency CLI calling VendorParity's public TCO API or reading the bundled 2026 JSON dataset.
 * Usage:
 *   npx vendorparity-tco ccaas --agents 120 --peak 70 --tier omni_wfm --carrier byoc
 *   npx vendorparity-tco mdr --endpoints 250 --servers 38 --retention 365
 *   npx vendorparity-tco dataset
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dir = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const cmd = args[0] || 'help';

function flag(name, fallback) {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
}

if (cmd === 'dataset') {
  console.log(readFileSync(join(__dir, '..', 'data', '2026-ccaas-mdr-benchmarks.json'), 'utf8'));
  process.exit(0);
}

if (cmd === 'ccaas') {
  const qs = new URLSearchParams({
    model: 'ccaas',
    agents: flag('agents', '100'),
    peakPct: flag('peak', '70'),
    tier: flag('tier', 'omni_wfm'),
    carrier: flag('carrier', 'bundled'),
    term: flag('term', '36'),
  });
  const res = await fetch(`https://vendorparity.com/api/tco?${qs}`);
  console.log(JSON.stringify(await res.json(), null, 2));
  process.exit(0);
}

if (cmd === 'mdr') {
  const qs = new URLSearchParams({
    model: 'mdr',
    endpoints: flag('endpoints', '250'),
    servers: flag('servers', '38'),
    retention: flag('retention', '90'),
    edr: flag('edr', 'defender_e5'),
  });
  const res = await fetch(`https://vendorparity.com/api/tco?${qs}`);
  console.log(JSON.stringify(await res.json(), null, 2));
  process.exit(0);
}

console.log(`VendorParity TCO CLI (https://vendorparity.com)
Commands:
  ccaas --agents 100 --peak 70 --tier omni_wfm --carrier bundled|byoc --term 36
  mdr   --endpoints 250 --servers 38 --retention 90|180|365 --edr defender_e5|crowdstrike|none
  dataset  Print bundled 2026 CCaaS & MDR benchmark JSON (CC BY 4.0)

Public Streamable HTTP MCP Endpoint: https://vendorparity.com/mcp
OpenAPI 3.1 Spec: https://vendorparity.com/openapi.json`);
