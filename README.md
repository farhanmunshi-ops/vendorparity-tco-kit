# VendorParity TCO Kit

Zero-dependency CLI and open 2026 benchmark dataset maintained by [VendorParity](https://vendorparity.com) for modeling enterprise **AI Contact Center (CCaaS)** 3-year Total Cost of Ownership (Five9, Genesys Cloud CX, NICE CXone, Talkdesk, Amazon Connect) and **Managed Detection & Response (MDR)** vs. U.S. BLS 24/7 in-house SOC staffing (Arctic Wolf, CrowdStrike Falcon Complete, Expel, Sophos MDR).

## Quick CLI Usage

```bash
# 3-Year CCaaS TCO comparison (separating seats, telecom/BYOC, AI usage, and Year 1 PS)
node bin/vendorparity-tco.mjs ccaas --agents 150 --peak 65 --tier omni_wfm --carrier byoc

# Annual MDR vs. In-House 24/7 SOC benchmark
node bin/vendorparity-tco.mjs mdr --endpoints 300 --servers 45 --retention 365 --edr defender_e5

# Dump bundled CC BY 4.0 2026 JSON benchmark dataset
node bin/vendorparity-tco.mjs dataset
```

## Public Remote MCP Server (Read-Only, Streamable HTTP)

Connect any MCP-compatible AI client directly to `https://vendorparity.com/mcp` (discovery manifest at `https://vendorparity.com/.well-known/mcp.json`, OpenAPI 3.1 at `https://vendorparity.com/openapi.json`):

- `calculate_ccaas_tco`: 3-year CCaaS invoice model across Five9, Genesys Cloud CX, NICE CXone, Talkdesk, and Amazon Connect.
- `calculate_mdr_tco`: Annual MDR market ranges vs. U.S. BLS 6-FTE in-house 24/7 SOC floor.
- `compare_enterprise_vendors`: Structured head-to-head CCaaS and MDR comparisons.
- `check_contract_traps`: Audits auto-renewal notice windows, minimum seat floors, BYOC fees, and AI metering caps.

## Interactive Web Calculators
- [3-Year CCaaS TCO Calculator](https://vendorparity.com/tools/ccaas-tco-calculator/)
- [Annual MDR & 24/7 In-House SOC Calculator](https://vendorparity.com/tools/mdr-tco-calculator/)
- [Concurrent vs. Named Seat Breakeven Calculator](https://vendorparity.com/tools/concurrent-vs-named-seat-calculator/)
- [2026 Executive Benchmark Report & PDF](https://vendorparity.com/research/)

## License
Code: MIT. Benchmark dataset (`data/2026-ccaas-mdr-benchmarks.json`): CC BY 4.0.

## Live AI Agent & Protocol Endpoints

Zero-authentication, read-only endpoints live on `https://vendorparity.com` for VendorParity enterprise CCaaS, MDR & colocation TCO models:

| Protocol | Endpoint | Notes |
|---|---|---|
| **Remote MCP** (Streamable HTTP) | `https://vendorparity.com/mcp` | JSON-RPC `initialize`, `tools/list`, `tools/call` (`/.well-known/mcp.json`) |
| **Microsoft NLWeb v0.5** | `https://vendorparity.com/ask?query=...` | Natural-language retrieval returning Schema.org JSON |
| **Google A2A Agent Card** | `https://vendorparity.com/.well-known/agent-card.json` | Machine-readable agent capabilities & skills |
| **Edge Markdown** | `Accept: text/markdown` or `?format=md` | Clean token-counted markdown with `x-markdown-tokens` header |
