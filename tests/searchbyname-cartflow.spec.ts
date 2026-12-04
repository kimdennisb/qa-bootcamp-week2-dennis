import { test, expect } from '@playwright/test';
import { SearchByName } from '../pages/searchByNamePage';
const API_URL = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';


test.describe("Search product item by name and cart work flow tests - UI and API tests", () => {

    //A search by name returns only products with the searched name
    test('C1 Search by name', async ({ page }) => {
        const searchPage = new SearchByName(page);

        await searchPage.goTo();

        //Wait for the products page to show the initial list
        await expect(searchPage.getProductHeadings.first()).toBeVisible();

        await searchPage.search('pliers');

        // Wait until the page says the search is done
        await expect(page.getByRole('heading', { name: 'Searched for: pliers' })).toBeVisible()
        await expect(page.getByRole('paragraph').filter({ hasText: "products found for 'pliers'" })).toBeVisible()

        // At least one product is shown, and no product is missing "pliers" in its name
        await expect(searchPage.getProductHeadings.first()).toBeVisible();
        await expect(searchPage.getProductHeadings.filter({ hasNotText: /pliers/i })).toHaveCount(0);
    })

    let createdCartID: string | null = null;

    test('C4 Add to a cart', async ({ request }) => {

        const cart = await request.post(`${API_URL}/carts`)

        //check that the cart is created and 201 created response returned
        expect(cart.ok()).toBeTruthy()
        expect(cart.status()).toBe(201)

        //use the response id from adding the cart
        const cartResponse = await cart.json();
        expect(cartResponse).toHaveProperty('id')
        const cartID = cartResponse.id

        //assign ID for cleanup
        createdCartID = cartID

        //Get the products and use one product to add to the cart
        const products = await request.get(`${API_URL}/products`)

        expect(products.ok()).toBeTruthy();
        expect(products.status()).toBe(200)

        const productsReponse = await products.json();
        expect(productsReponse.total).toBeGreaterThan(0);
        const productID = productsReponse.data[0].id


        const addProductToCart = await request.post(`${API_URL}/carts/${cartID}`, {
            data: {
                product_id: productID,
                quantity: 10
            }
        })

        expect(addProductToCart.status()).toBe(200)
        expect(await addProductToCart.json()).toEqual({ result: 'item added or updated' });

        const getCart = await request.get(`${API_URL}/carts/${cartID}`)
        expect(getCart.status()).toBe(200)

        const getCartBody = await getCart.json()
        expect(getCartBody.id).toBe(cartID)
        expect(getCartBody.cart_items).toHaveLength(1)
        expect(getCartBody.cart_items[0].product_id).toBe(productID)
        expect(getCartBody.cart_items[0].quantity).toBe(10)

    })

    test('C5 Deleted cart returns 404', async ({ request }) => {
        const cart = await request.post(`${API_URL}/carts`)
        expect(cart.status()).toBe(201)
        const cartID = (await cart.json()).id

        const deleteCart = await request.delete(`${API_URL}/carts/${cartID}`)
        expect(deleteCart.status()).toBe(204)

        const getCart = await request.get(`${API_URL}/carts/${cartID}`)
        expect(getCart.status()).toBe(404)
    })

    //cleanup - delete the cart C4 created
    test.afterEach('cleanup', async ({ request }) => {
        if (createdCartID === null) return
        const deleteCart = await request.delete(`${API_URL}/carts/${createdCartID}`)
        createdCartID = null
        expect(deleteCart.status()).toBe(204);
    })
})