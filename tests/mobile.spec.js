import {test,expect} from '@playwright/test';
for(const width of [320,375,390,430])test('mobile '+width+' — navigation, panels, form, cards',async({page},info)=>{
 await page.setViewportSize({width,height:844});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');
 await expect(page.locator('.event-card')).toHaveCount(15);
 await expect(page.locator('.wheel-track')).toBeVisible();
 await expect(page.locator('.bottom-item')).toHaveCount(3);
 await page.getByRole('button',{name:'Чаты',exact:true}).click();
 await expect(page.getByRole('button',{name:'Чаты',exact:true})).toHaveAttribute('aria-current','page');
 await page.getByRole('button',{name:'Сбор',exact:true}).click();
 await page.locator('[aria-controls="drawer"]').click();await expect(page.locator('#drawer')).toHaveClass(/open/);
 await page.locator('#drawerClose').click();await expect(page.locator('#drawer')).not.toHaveClass(/open/);
 await page.locator('#noticeButton').click();await expect(page.locator('#noticeDrawer')).toHaveClass(/open/);
 await page.locator('#noticeReadAll').click();await expect(page.locator('#noticeReadAll')).toBeDisabled();
 await page.locator('#noticeClose').click();
 await page.locator('.event-card').first().locator('h2').click();await expect(page.locator('.detail-sheet')).toHaveClass(/open/);
 await page.locator('.sheet-close').click();await expect(page.locator('.detail-sheet')).not.toHaveClass(/open/);
 await page.locator('.create-button').click();await expect(page.locator('.ce-panel')).toBeVisible();
 await page.locator('#ce-name').fill('Локальный сбор '+width);
 await page.getByRole('button',{name:'Использовать «Локальный сбор '+width+'»'}).click();
 await page.locator('#ce-start').click();await expect(page.locator('#ce-picker')).toBeVisible();
 await page.locator('#ce-quick').getByRole('button',{name:'19:00',exact:true}).click();
 await page.locator('#ce-done').click();await expect(page.locator('#ce-start')).toHaveText('19:00');
 await page.getByRole('button',{name:'Опубликовать сбор'}).click();
 await expect(page.locator('.event-card')).toHaveCount(16);await expect(page.locator('.event-card').filter({hasText:'Локальный сбор '+width})).toHaveCount(1);
 await expect(page.locator('.ce-panel')).toBeHidden();
 await page.locator('.create-button').click();await expect(page.locator('.ce-panel')).toBeVisible();await page.locator('#backButton').click();await expect(page.locator('.ce-panel')).toBeHidden();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 expect(errors).toEqual([]);await page.screenshot({path:info.outputPath('mobile.png')});
});
test('reduced motion and repeated interactions',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('.wheel-track')).toBeVisible();
 for(let i=0;i<5;i++){await page.locator('.create-button').click();await expect(page.locator('.ce-panel')).toBeVisible();await page.locator('#backButton').click();await expect(page.locator('.ce-panel')).toBeHidden()}
 await page.locator('.pull-refresh-access').focus();await page.keyboard.press('Enter');await expect(page.locator('.pull-refresh-status')).toHaveText('Демонстрационные сборы обновлены');await expect(page.locator('.pull-refresh')).toHaveAttribute('data-state','idle');
});
