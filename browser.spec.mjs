import {test,expect} from '@playwright/test';
const url=process.env.DEMO_URL||'http://127.0.0.1:8000/';
test('form validation and dialog focus restoration',async ({page})=>{
 await page.goto(url);
 await page.getByRole('button',{name:'Validate form'}).click();
 await expect(page.getByLabel('Name',{exact:true})).toBeFocused();
 await expect(page.locator('#name-error')).toBeVisible();
 await page.getByLabel('Name',{exact:true}).fill('Demo');
 await page.getByLabel('Email',{exact:true}).fill('invalid');
 await page.getByLabel('Message',{exact:true}).fill('Example message');
 await page.getByRole('button',{name:'Validate form'}).click();
 await expect(page.locator('#email-error')).toHaveText('Enter a valid email address.');
 await page.getByLabel('Email',{exact:true}).fill('demo@example.com');
 await page.getByRole('button',{name:'Validate form'}).click();
 await expect(page.locator('#form-status')).toHaveText('Validation successful. No information was sent.');
 const opener=page.getByRole('button',{name:'Open dialog'});
 await opener.click(); await expect(page.getByRole('dialog')).toBeVisible();
 await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).not.toBeVisible(); await expect(opener).toBeFocused();
});
test('mobile viewport has no document overflow or page errors',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:320,height:800});await page.goto(url);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});
