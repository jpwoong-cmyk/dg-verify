import test from 'node:test';import assert from 'node:assert/strict';import {flightStations} from './stations.js';import {jobKey} from './resources.js';
test('station codes normalize without inventing airport values',()=>assert.deepEqual(flightStations(' sin ','icn'),{loading:'SIN',unloading:'ICN',source:'user-confirmed'}));
test('invalid or identical station codes rejected',()=>{for(const pair of [['','ICN'],['SIN','SIN'],['S1N','ICN'],['SING','ICN']])assert.equal(flightStations(...pair),null);});
test('flight changes invalidate checkpoint identity',async()=>{const f=new File(['x'],'a.pdf');assert.notEqual(await jobKey([f],{flight:flightStations('SIN','ICN')}),await jobKey([f],{flight:flightStations('SIN','NRT')}));});
