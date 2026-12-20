import {test} from 'node:test';import assert from 'node:assert/strict';import {compare} from './verify.js';import {nativeEntries,validateAI} from './extract.js';import {rowsFrom} from './mapping.js';
const s={awb:'72212345678',un:'ID8000',packages:'9',quantity:'4.72',unit:'KG',basis:'Gross'};
test('gross indicator missing',()=>assert.equal(compare([s],[{...s,basis:null}]).find(x=>x.field==='basis').result,'difference'));
test('duplicate ambiguous',()=>assert.equal(compare([s,s],[s])[0].result,'unknown'));
test('distinct same AWB groups',()=>{const t={...s,packages:'12',quantity:'4.96'};assert.equal(compare([s,t],[t,s]).filter(x=>x.field==='quantity'&&x.result==='correct').length,2)});
test('missing AWB not invented',()=>assert.equal(compare([{...s,awb:null}],[s])[0].result,'unknown'));
test('AI invalid UN rejected',()=>assert.equal(validateAI({un:'40FT'},'').un,null));
test('headers and footers excluded',()=>assert.equal(rowsFrom([[],['Air Waybill Number','UN/ID'],['72212345678','ID8000'],["Captain's Signature",'']],0,{awb:0,un:1},'S').length,1));
test('native overpack',()=>{const r=nativeEntries('SHIPPER’S DECLARATION FOR DANGEROUS GOODS\nAir Waybill No.\nNATURE AND QUANTITY OF DANGEROUS GOODS\nID Consumer Commodity 9 9 Fibreboard Boxes Y963\n8000 Avg Gross Weight\nper box = 4.72KgG\nOverpack Used\n# SAMPLE\nTotal Qty: 42.48KgG\nAdditional Handling Information');assert.equal(r[0].quantity,'4.72');assert.equal(r[0].awb,null);assert.equal(r[0].total,'42.48');});
