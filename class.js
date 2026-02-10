class Product{
    constructor(_name, _price, _stock, _unit){
        this.nama = _name; 
        this.harga = _price; 
        this.stok = _stock;
        this.unit = _unit;
    }
}

const product1 = new Product('Indomie Goreng 110gr', 3100, 1999, 'DUS')
const product2 = new Product('Pop Mie Ayam Bawang', 4500, 2999, 'DUS')
console.log(product1)
console.log(product2)