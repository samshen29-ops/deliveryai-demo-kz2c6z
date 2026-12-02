import { test, expect, type Page } from '@playwright/test'

async function openProduct(page: Page) {
  await page.goto('/#/products/le-jardin-de-minuit')
  await expect(page.getByRole('heading', { name: 'Le Jardin de Minuit', level: 1 })).toBeVisible()
}

async function fillCheckout(page: Page) {
  await page.getByLabel('Email').fill('camille@example.com')
  await page.getByLabel('First name').fill('Camille')
  await page.getByLabel('Last name').fill('Laurent')
  await page.getByLabel('Address', { exact: true }).fill('12 Rue de Rivoli')
  await page.getByLabel('City').fill('Paris')
  await page.getByLabel('Postal code').fill('75004')
  await page.getByLabel('Country / region').selectOption('France')
  await page.getByLabel('Card number').fill('4242424242424242')
  await page.getByLabel('Expiry date').fill('1228')
  await page.getByLabel('Security code').fill('123')
  await page.getByLabel('Name on card').fill('Camille Laurent')
}

test.describe('REQ-001 品牌首页与导航', () => {
  test('首页呈现双语品牌、主视觉与精选系列', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Maison Élan/)
    await expect(page.getByRole('heading', { name: /Stories,\s*printed in\s*silk/ })).toBeVisible()
    await expect(page.getByRole('link', { name: /Discover the collection/i })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Le Jardin de Minuit' }).first()).toBeVisible()
    await expect(page.getByText('Six stories. Six ways to wander.')).toBeVisible()
  })

  test('主导航可进入商店并保持 URL 深链接', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Shop', exact: true }).click()
    await expect(page).toHaveURL(/#\/shop$/)
    await expect(page.getByRole('heading', { name: 'Silk squares, made to be lived in.' })).toBeVisible()
    await expect(page.getByText('6 results')).toBeVisible()
  })

  test('语言切换为中文并持久化', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Language' }).click()
    await expect(page.getByRole('heading', { name: /把故事/ })).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await page.reload()
    await expect(page.getByRole('heading', { name: /把故事/ })).toBeVisible()
    await expect(page.getByRole('link', { name: '选购', exact: true })).toBeVisible()
  })

  test('移动端菜单可导航且无横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await dialog.getByRole('link', { name: 'Shop', exact: true }).click()
    await expect(page).toHaveURL(/#\/shop$/)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  })
})

test.describe('REQ-002 系列筛选与搜索', () => {
  test('限量系列筛选只展示限量作品', async ({ page }) => {
    await page.goto('/#/shop?collection=limited')
    await expect(page.getByText('1 results')).toBeVisible()
    await expect(page.getByRole('heading', { name: "The Cartographer's Dream" })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Le Jardin de Minuit' })).toHaveCount(0)
  })

  test('搜索可定位作品并进入详情页', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Search' }).first().click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox', { name: 'Search' }).fill('garden')
    await expect(dialog.getByText('Le Jardin de Minuit')).toBeVisible()
    await dialog.getByRole('link', { name: /Le Jardin de Minuit/ }).click()
    await expect(page).toHaveURL(/#\/products\/le-jardin-de-minuit$/)
    await expect(page.getByRole('heading', { name: 'Le Jardin de Minuit', level: 1 })).toBeVisible()
  })

  test('心愿单可保存作品并在独立页面展示', async ({ page }) => {
    await page.goto('/#/shop')
    await page.getByRole('button', { name: 'Save to wishlist' }).first().click()
    await page.locator('header').getByRole('link', { name: 'Wishlist' }).click()
    await expect(page).toHaveURL(/#\/wishlist$/)
    await expect(page.getByRole('heading', { name: 'Saved for later' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Le Jardin de Minuit' })).toBeVisible()
  })
})

test.describe('REQ-003 商品与购物袋', () => {
  test('商品详情支持配色与数量选择并加入购物袋', async ({ page }) => {
    await openProduct(page)
    await expect(page.getByText('$245')).toBeVisible()
    await page.getByRole('button', { name: 'Aube' }).click()
    await page.getByRole('button', { name: /Quantity \+/ }).click()
    await page.getByRole('button', { name: 'Add to bag', exact: true }).click()
    const drawer = page.getByRole('dialog')
    await expect(drawer.getByRole('heading', { name: 'Your bag' })).toBeVisible()
    await expect(drawer.getByText('2 pieces')).toBeVisible()
    await expect(drawer.getByText('$490').first()).toBeVisible()
  })

  test('购物袋页面可修改数量且小计同步', async ({ page }) => {
    await openProduct(page)
    await page.getByRole('button', { name: 'Add to bag', exact: true }).click()
    await page.getByRole('link', { name: 'View bag' }).first().click()
    await expect(page).toHaveURL(/#\/cart$/)
    await expect(page.getByRole('dialog')).toBeHidden()
    await page.locator('#main-content').getByRole('button', { name: /Quantity for Le Jardin de Minuit \+/ }).click()
    await expect(page.getByText('2 pieces')).toBeVisible()
    await expect(page.getByText('$490').first()).toBeVisible()
  })
})

test.describe('REQ-004 结算与订单确认', () => {
  test('空表单提交展示必填校验', async ({ page }) => {
    await openProduct(page)
    await page.getByRole('button', { name: 'Add to bag', exact: true }).click()
    await page.getByRole('link', { name: 'Checkout' }).click()
    await expect(page).toHaveURL(/#\/checkout$/)
    await page.getByRole('button', { name: 'Place order' }).click()
    await expect(page.getByRole('alert')).toHaveText('Please complete the required fields.')
  })

  test('完成结算后生成订单并清空购物袋', async ({ page }) => {
    await openProduct(page)
    await page.getByRole('button', { name: 'Add to bag', exact: true }).click()
    await page.getByRole('link', { name: 'Checkout' }).click()
    await fillCheckout(page)
    await page.getByRole('button', { name: 'Place order' }).click()
    await expect(page).toHaveURL(/#\/order\/ME-[A-Z0-9]+$/, { timeout: 10000 })
    await expect(page.getByRole('heading', { name: 'A little beauty, on its way.' })).toBeVisible()
    await expect(page.getByText(/ME-[A-Z0-9]+/).first()).toBeVisible()
    await expect(page.getByText('This is a demonstration order.')).toBeVisible()
    const cart = await page.evaluate(() => localStorage.getItem('maison-elan-cart'))
    expect(cart).toBe('[]')
  })
})

test.describe('REQ-005 内容页', () => {
  test('工坊页呈现工艺步骤与数字', async ({ page }) => {
    await page.goto('/#/atelier')
    await expect(page.getByRole('heading', { name: /Made slowly/ })).toBeVisible()
    await expect(page.getByText('01 — Painted')).toBeVisible()
    await expect(page.getByText('150', { exact: true })).toBeVisible()
  })

  test('手记列表可打开文章并显示引语', async ({ page }) => {
    await page.goto('/#/journal')
    await expect(page.getByRole('heading', { name: 'Notes from the studio.' })).toBeVisible()
    await page.getByRole('link', { name: /The alchemy of color/ }).click()
    await expect(page).toHaveURL(/#\/journal\/the-alchemy-of-color$/)
    await expect(page.getByRole('heading', { name: 'The alchemy of color', level: 1 })).toBeVisible()
    await expect(page.getByText('The eye remembers. The machine does not.')).toBeVisible()
  })

  test('客户服务页 FAQ 可展开', async ({ page }) => {
    await page.goto('/#/care')
    await expect(page.getByRole('heading', { name: 'Care, considered.' })).toBeVisible()
    await page.getByText('Is every scarf really hand-finished?').click()
    await expect(page.getByText(/Each hem is rolled and stitched by hand/)).toBeVisible()
  })

  test('隐私政策与使用条款可独立访问', async ({ page }) => {
    await page.goto('/#/privacy')
    await expect(page.getByRole('heading', { name: 'Your privacy, held lightly.' })).toBeVisible()
    await page.goto('/#/terms')
    await expect(page.getByRole('heading', { name: 'A few gentle conditions.' })).toBeVisible()
    await expect(page.getByText('A concept, not a shop')).toBeVisible()
  })
})
