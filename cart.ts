import CartItem from "./cartItem"
import Product from "./product"
export default class Cart {
    private cartItems: CartItem[] = []

    addItem(item: Product, qty: number = 1): void {
        const cartItem = this.cartItems.find(i => i.product.id === item.id)
        if (cartItem) {
            cartItem.updateQty = qty
        } else {
            const newItem = new CartItem(item, qty)
            this.cartItems.push(newItem)
        }
    }

    removeItem(id: number): void {
        this.cartItems = this.cartItems.filter(item => item.product.id !== id)
    }

    increaseItem(id: number): void {
        const cartItem = this.cartItems.find(item => item.product.id === id)

        if(cartItem) {
            cartItem.qty += 1
        }
    }

    decreaseItem(id: number): void {
        const cartItem = this.cartItems.find(item => item.product.id === id)

        if(cartItem && cartItem.qty > 1) {
            cartItem.qty -= 1
        }
    }

    getItems(): CartItem[] {
        return this.cartItems
    }
}