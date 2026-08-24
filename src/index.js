import fs from 'node:fs/promises';
const raw=await fs.readFile('data/flows.csv','utf8').catch(()=> '');
const lines=raw.trim().split(/\r?\n/).slice(1).filter(Boolean);
const rows=lines.map(line=>{const [wallet,counterparty,direction]=line.split(',').map(x=>x.trim());return {wallet:wallet?.toLowerCase(),counterparty:counterparty?.toLowerCase(),direction};}).filter(x=>x.wallet&&x.counterparty);
if(!rows.length){console.log('No data. Add rows to data/flows.csv.');process.exit(0);}
const byWallet=new Map(); for(const r of rows){if(!byWallet.has(r.wallet))byWallet.set(r.wallet,new Set());byWallet.get(r.wallet).add(r.counterparty);}
const wallets=[...byWallet.keys()];
for(let i=0;i<wallets.length;i++)for(let j=i+1;j<wallets.length;j++){
 const a=wallets[i],b=wallets[j],shared=[...byWallet.get(a)].filter(x=>byWallet.get(b).has(x));
 if(shared.length)console.log(`${a} <-> ${b}: ${shared.length} shared counterparties [${shared.join(', ')}]`);
}
