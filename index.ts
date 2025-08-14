import Product from "./product";
import Cart from "./cart";
import Transaction from "./transaction";

const mouse = new Product(1, 'Mouse', 'mouse presisi tinggi', 120000)
const laptop = new Product(2, 'Acer Nitro 14', 'laptop performa tinggi', 8120000)

const cart = new Cart()

cart.addItem(mouse, 2)
cart.addItem(laptop, 1)

const transaction = new Transaction('Budi', cart.getItems())
transaction.getReceipt()