import {test} from 'node:test';import assert from 'node:assert/strict';import {compare} from './verify.js';
test('gross indicator missing is flagged',()=>{const r=compare([{awb:'722-12345678',un:'UN3082',quantity:'5.260',basis:'G'}],[{awb:'72212345678',un:'UN3082',quantity:'5.26',row:2}]);assert.equal(r.find(x=>x.field==='quantity').result,'correct');assert.equal(r.find(x=>x.field==='basis').result,'difference');});
test('duplicate source entries are not silently merged',()=>{const s={awb:'72212345678',un:'UN3082'};assert.equal(compare([s,s],[s])[0].result,'unknown');});
test('unknown source remains unknown',()=>{assert.equal(compare([{awb:'1',un:'UN1'}],[{awb:'1',un:'UN1',uld:'ABC'}]).find(x=>x.field==='uld').result,'unknown');});
