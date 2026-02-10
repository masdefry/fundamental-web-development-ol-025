/*
    🧩 Case01 – Analisa property data
    Sebuah aplikasi e-commerce memiliki beberapa kategori produk, misalnya:
    ▪️Fashion
    ▪️Electronic
    ▪️Foods

    Tugas:
    1. Tentukan property apa saja yang dimiliki oleh masing-masing category product
    2. Tuliskan minimal 3–5 property untuk tiap category
    
    🧩 Case02 - Impelentasi
    Berdasarkan hasil analisis pada soal nomor 1:

    Tugas: 
    1. Buat class terpisah untuk setiap category product
    2. Setiap class harus memiliki constructor untuk mengisi property-nya

*/
class Products{
    constructor(name, price, stock, image, description){
        this.name           = name;
        this.price          = price;
        this.stock          = stock;
        this.image          = image;
        this.description    = description;
    }
}

class Fashion extends Products {
    constructor(fashionId, name, price, stock, size, material, image, description) {
        this.fashionId      = fashionId;
        this.size           = size;
        this.material       = material;
        super(name, price, stock, image, description)
    }
}
class Electronic extends Products{
    constructor(electronicId, name, price, stock, image, description, powerSupply, guarantee, volume, weight) {
        this.electronicId = electronicId;        
        this.powerSupply = powerSupply;
        this.guarantee = guarantee;
        this.volume = volume;
        this.weight = weight;
        super(name, price, stock, image, description)

    }
}
class Food extends Products {
    constructor(foodId, name, price, stock, image, description, ingridients, weight, calory) {
        this.foodId = foodId;
        this.ingridients = ingridients;
        this.weight = weight;
        this.calory = calory;
        super(name, price, stock, image, description)
    }
}