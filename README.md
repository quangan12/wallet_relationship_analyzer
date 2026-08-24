# Wallet Relationship Analyzer

Offline CSV analyzer to identify shared counterparties and possible common funders across wallets.

## Input
Create `data/flows.csv` with header:
```csv
wallet,counterparty,direction
0xWalletA,0xFundSource,in
0xWalletB,0xFundSource,in
```
Then run `npm start -- analyze`.

This is a heuristic for research only. Shared counterparties do not prove common ownership or Sybil activity.
