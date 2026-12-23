import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate,calculators} from '../calculators.js';
import {courses,lessons,questions} from '../content.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test('reference calculations',()=>{near(calculate('frequency',[1]),1e6);near(calculate('wavelength',[2.4,3e8]),.125);near(calculate('snr',[-54,-90]),36);near(calculate('link',[20,4,4,4,69,0]),-45);near(calculate('beacon',[100]),102.4);near(calculate('airtime',[1500,6]),2);near(calculate('rts',[44,16,300,44]),436);near(calculate('cts',[436,44,16]),376);near(calculate('dbm',[100]),20)});
test('all default inputs work',()=>calculators.forEach(c=>assert.ok(Number.isFinite(calculate(c.id,c.fields.map(x=>x[1]))))));
test('invalid inputs rejected',()=>{assert.throws(()=>calculate('frequency',[0]));assert.throws(()=>calculate('db',[-1,2]));assert.throws(()=>calculate('snr',['',-90]));assert.throws(()=>calculate('cts',[1,44,16]))});
test('course and question references',()=>{assert.equal(courses.reduce((s,c)=>s+c.slides,0),93);assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);questions.forEach(q=>{assert.ok(lessons.some(l=>l.id===q.lesson));assert.ok(q.options.includes(q.answer));assert.equal(new Set(q.options).size,q.options.length)})});
