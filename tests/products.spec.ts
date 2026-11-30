import { test, expect } from "@playwright/test"

test('GET /products returns products with a name and a price', async ({ request }) => {
    const response = await request.get('https://api.practicesoftwaretesting.com/products')
    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(body.data.length).toBeGreaterThan(0)

    for (const product of body.data) {
        expect(product.name).toBeTruthy()
        expect(product.price).toBeGreaterThan(0)
    }

})