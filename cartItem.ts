import Product from "./product"

export default class CartItem {
    public product
    public qty
    public subtotal: number = 0

    constructor(product: Product, qty: number) {
        this.product = product
        this.qty = qty
        this.updateSubtotal()
    }
    
    set updateQty(qty: number) {
        this.qty += qty
        this.updateSubtotal()
    }

    private updateSubtotal() {
        this.subtotal = this.product.price * this.qty
    }
}