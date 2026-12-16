import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('document structure and JavaScript syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const m of html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g))for(const id of m[1].split(' '))assert.ok(ids.includes(id),'Missing ID: '+id);
 assert.doesNotThrow(()=>new Function(script));
});
test('validation error selection',()=>{
 const code=script.slice(script.indexOf('function errorFor'),script.indexOf('function render(field)'));
 const errorFor=new Function(code+';return errorFor')();
 assert.equal(errorFor({value:' ',name:'name'}),'Enter your name.');
 assert.equal(errorFor({value:'bad',type:'email',validity:{valid:false}}),'Enter a valid email address.');
 assert.equal(errorFor({value:'a@b.com',type:'email',validity:{valid:true}}),'');
 assert.equal(errorFor({value:'hello',type:'text'}),'');
});
