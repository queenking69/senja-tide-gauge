import test from 'node:test'; import assert from 'node:assert';
import {TideGauge,aggregate,median} from './tide.mjs';
test('median odd/even',()=>{assert.equal(median([1,3,2]),2);assert.equal(median([1,3]),2)});
test('outlier rejected',()=>{const a=aggregate([{cm:40},{cm:42},{cm:41},{cm:400}]);assert.equal(a.value,41);assert.equal(a.rejected,1);assert.equal(a.level,'WASPADA')});
test('levels',()=>{assert.equal(aggregate([{cm:10}]).level,'AMAN');assert.equal(aggregate([{cm:120}]).level,'AWAS')});
test('one report per reporter, update replaces',()=>{const g=new TideGauge();g.report('Sungai A',30,'a');g.report('Sungai A',90,'a');assert.equal(g.status('Sungai A').value,90);assert.equal(g.status('Sungai A').used,1)});
test('invalid rejected',()=>{const g=new TideGauge();assert.throws(()=>g.report('X',-1,'a'));assert.throws(()=>g.report('',10,'a'))});
test('empty station null',()=>{assert.equal(new TideGauge().status('none'),null)});
