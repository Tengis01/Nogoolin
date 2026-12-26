// Playwright CLI: open the storefront in a Chromium session, then run-code
// --filename=apps/web/tests/guide.browser.js. No server is started here.
async (page) => {
  const origin = new URL(page.url()).origin;
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  const heading = page.locator('#guide-heading');
  const trigger = page.locator('#guide-questions-trigger');
  const drawer = page.locator('#guide-questions');
  const desktop = page.locator('#guide-index');
  const close = page.locator('#guide-questions-close');
  const waitForExpanded = (open) => page.waitForFunction((expected) => {
    const button = document.querySelector('#guide-questions-trigger');
    const dialog = document.querySelector('#guide-questions');
    return button.getAttribute('aria-expanded') === String(expected) && dialog.open === expected;
  }, open);
  const isFocused = (locator) => locator.evaluate((element) => element === document.activeElement);
  const assertRestored = async () => {
    await waitForExpanded(false);
    check(await isFocused(trigger), 'Focus did not return to the question trigger');
  };

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(origin + '/learn/vessel');
  check((await heading.textContent()) === 'Хүжийн сав сонгохдоо юу хэмжих вэ?', 'Direct URL showed the wrong answer');
  check(await desktop.isVisible() && !(await trigger.isVisible()), 'Desktop index is not used');
  check(await desktop.locator('a[aria-current="page"]').getAttribute('href') === '/learn/vessel', 'Desktop current question is wrong');
  await page.locator('#guide-next').click();
  await page.waitForURL('**/learn/visit');
  await page.goBack();
  await page.waitForURL('**/learn/vessel');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(origin + '/learn');
  check((await heading.textContent()) === 'Хийдэд анх очихдоо юунаас эхлэх вэ?', 'The first answer is missing');
  check(await trigger.isVisible() && !(await desktop.isVisible()), 'Mobile question button is missing');
  const box = await trigger.boundingBox();
  check(box.y >= 0 && box.y + box.height <= 844, 'Question button is not in the initial viewport');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await waitForExpanded(true);
  check(await isFocused(close), 'The drawer did not focus its close button');
  check(await drawer.evaluate((element) => getComputedStyle(element).animationName === 'none'), 'Reduced motion did not disable the drawer animation');
  await page.keyboard.press('Tab');
  check(await drawer.evaluate((element) => element.contains(document.activeElement)), 'Tab left the modal');
  await page.keyboard.press('Escape');
  await assertRestored();
  await trigger.click();
  await page.mouse.click(380, 200);
  await assertRestored();
  await trigger.click();
  await close.click();
  await assertRestored();

  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true });
  const swipe = async (x, y, dx, dy) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let i = 1; i <= 5; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / 5, y: y + dy * i / 5 }] });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  try {
    await swipe(75, 320, 120, 5);
    await waitForExpanded(true);
    await swipe(175, 320, -115, 5);
    await assertRestored();
  } finally {
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await cdp.detach();
  }
  await trigger.focus();
  await page.keyboard.press('Enter');
  await waitForExpanded(true);
  await drawer.locator('a[href="/learn/incense"]').press('Enter');
  await page.waitForURL('**/learn/incense');
  await waitForExpanded(false);
  await page.waitForFunction(() => document.activeElement.id === 'guide-heading');
  check((await heading.textContent()).startsWith('Гэрийнхэн хүж захилаа.'), 'Drawer navigation did not select the linked answer');

  await page.goto(origin + '/#faq');
  const faq = page.locator('#faq');
  check(await faq.locator('details').count() === 5, 'The shopping FAQ is incomplete');
  await faq.locator('summary').first().press('Enter');
  check(await faq.locator('details[open] p').isVisible(), 'FAQ answer is not visible');
  check(!/хаалттай|Хүргэлтгүй|дэлгүүрээс очиж авна/.test(await faq.textContent()), 'Hard-coded fulfillment policy');
  check(await faq.locator('a[href*="order-status"]').count() === 0, 'Prototype order-status link leaked into the FAQ');
  return 'Guide desktop, direct/back navigation, mobile dialog, keyboard, touch swipes, reduced motion and FAQ passed';
}
