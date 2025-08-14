import CartItem from "./cartItem"

export default class Transaction {
    public name: string = ''
    public total: number = 0
    public tanggal: string = ''
    public detail: CartItem[] = []

    constructor(name: string, detail: CartItem[]) {
        this.name = name
        this.tanggal = (new Date()).toISOString().slice(0, 10)
        this.detail = detail
        this.total = this.detail.reduce((total, item) => total + item.subtotal, 0)
    }

    getReceipt(): void {
        console.log('              My Mart');
        console.log('Jl. Soekarno Hatta No. 22, Rejeng Mendoan\nSurabaya');
        console.log('        No. Telp 08123456789');
        console.log('       3812766126217371273732');
        console.log('-----------------------------------------');
        console.log(`${this.tanggal}              ${this.name}`);
        console.log(`11:58:35                            Ahmed`);
        console.log(`                    Jl. Diponegoro 1, Sby`);
        console.log('-----------------------------------------');
        let totalQTY = 0;
        this.detail.forEach((item, index) => {
            console.log(`${index + 1}. ${item.product.name}`);
            console.log(`${item.qty} x ${item.product.price}    Rp. ${item.subtotal}`);
            totalQTY += item.qty;
        });
        console.log('-----------------------------------------');
        console.log(`Total QTY : ${totalQTY}`);
        console.log(`Total                    ${this.total}`);
        console.log(`\n     Terimakasih Telah Berbelanja`);
    }
}