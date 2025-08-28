// Products Data
const products = [
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 1
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 2
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 3
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 4
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 5
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 6
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 7
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 8
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 9
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 10
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 11
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 12
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 13
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 14
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 15
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 16
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 17
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 18
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 19
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 20
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 21
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 22
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 23
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 24
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 25
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 26
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 27
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 28
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 29
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 30
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 31
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 32
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 33
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 34
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 35
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 36
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 37
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 38
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 39
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 40
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 41
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 42
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 43
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 44
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 45
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 46
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 47
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 48
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 49
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 50
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 51
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 52
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 53
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 54
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 55
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 56
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 57
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 58
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 59
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 60
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 61
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 62
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 63
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 64
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 65
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 66
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 67
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 68
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 69
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 70
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 71
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 72
    },
    {
        "img": "products/apparel-1850804_640.jpg",
        "name": "Stylish Summer T-Shirt",
        "price": 1899.99,
        "rating": 4.8,
        "sold": 1243,
        "id": 73
    },
    {
        "img": "products/bitcoin-7745499_640.jpg",
        "name": "Bitcoin Themed Accessories",
        "price": 2499.99,
        "rating": 4.5,
        "sold": 876,
        "id": 74
    },
    {
        "img": "products/dress-shop-97261_640.jpg",
        "name": "Elegant Evening Dress",
        "price": 4599.99,
        "rating": 4.9,
        "sold": 532,
        "id": 75
    },
    {
        "img": "products/ecommerce-3563183_640.jpg",
        "name": "Smartphone Stand",
        "price": 1299.99,
        "rating": 4.3,
        "sold": 2100,
        "id": 76
    },
    {
        "img": "products/fashion-5412084_640.jpg",
        "name": "Designer Handbag",
        "price": 6899.99,
        "rating": 4.7,
        "sold": 342,
        "id": 77
    },
    {
        "img": "products/footwear-1838767_640.jpg",
        "name": "Comfortable Sneakers",
        "price": 3299.99,
        "rating": 4.6,
        "sold": 1567,
        "id": 78
    },
    {
        "img": "products/garment-racks-5259773_640.jpg",
        "name": "Clothing Rack Organizer",
        "price": 2199.99,
        "rating": 4.4,
        "sold": 789,
        "id": 79
    },
    {
        "img": "products/glasses-7296952_640.jpg",
        "name": "Fashion Sunglasses",
        "price": 1599.99,
        "rating": 4.2,
        "sold": 2345,
        "id": 80
    }
];

// Deals data
const deals = [
    {
        title: "Bundle Deals",
        description: "3+ from US $2.99",
        items: [
            {
                img: "amazonimg.jpg_.avif",
                name: "1:12 Dollhouse miniature Express",
                price: 1738.96,
                rating: 4.8,
                sold: 1000
            },
            {
                img: "laptopcase.avif",
                name: "Laptop Case For New MacBook Pro 14",
                price: 1845.11,
                rating: 4.7,
                sold: 1000
            }
        ]
    },
    {
        title: "Super Savings",
        description: "Up to 70% OFF",
        items: [
            {
                img: "amazonimg.jpg_.avif",
                name: "1:12 Dollhouse miniature Express",
                price: 1738.96,
                rating: 4.8,
                sold: 1000
            },
            {
                img: "laptopcase.avif",
                name: "Laptop Case For New MacBook Pro 14",
                price: 1845.11,
                rating: 4.7,
                sold: 1000
            }
        ]
    },
    {
        title: "Limited Time Offers",
        description: "Today Only",
        items: [
            {
                img: "amazonimg.jpg_.avif",
                name: "1:12 Dollhouse miniature Express",
                price: 1738.96,
                rating: 4.8,
                sold: 1000
            },
            {
                img: "laptopcase.avif",
                name: "Laptop Case For New MacBook Pro 14",
                price: 1845.11,
                rating: 4.7,
                sold: 1000
            }
        ]
    }
];

// Shopping cart
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const dealsContainer = document.querySelector('.deals-container');
const cartCount = document.querySelector('.cart-count');

// Display products
function displayProducts(products) {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="product-price">NGN ${product.price.toFixed(2)}</div>
            <div class="rating">
                <i class="fas fa-star"></i>
                <span>${product.rating}</span>
                <span>|</span>
                <span>${product.sold}+ sold</span>
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Display deals
function displayDeals() {
    dealsContainer.innerHTML = '';
    
    deals.forEach(deal => {
        const dealCard = document.createElement('div');
        dealCard.className = 'deal-card';
        
        let itemsHTML = '';
        deal.items.forEach(item => {
            itemsHTML += `
                <div class="deal-item">
                    <img src="${item.img}" alt="${item.name}">
                    <h4>${item.name}</h4>
                    <div class="product-price">NGN ${item.price.toFixed(2)}</div>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${item.rating}</span>
                        <span>|</span>
                        <span>${item.sold}+ sold</span>
                    </div>
                </div>
            `;
        });
        
        dealCard.innerHTML = `
            <h3 class="deal-tittle">${deal.title}</h3>
            <div class="deal-promo">
                <i class="fas fa-shopping-basket"></i>
                <span>${deal.description}</span>
                <i class="fas fa-chevron-right"></i>
            </div>
            <div class="deal-items">
                ${itemsHTML}
            </div>
        `;
        
        dealsContainer.appendChild(dealCard);
    });
}

// Add to cart function
// function addToCart(productId) {
//     const product = products.find(p => p.id === productId);
//     if (product) {
//         const existingItem = cart.find(item => item.id === productId);
//         if (existingItem) {
//             existingItem.quantity += 1;
//         } else {
//             cart.push({...product, quantity: 1});
//         }
//         updateCartCount();
//         showNotification(`${product.name} added to cart!`);
//     }
// }

// // Update cart count
// function updateCartCount() {
//     const count = cart.reduce((total, item) => total + item.quantity, 0);
//     cartCount.textContent = count;
//     cartCount.style.display = count > 0 ? 'flex' : 'none';
// }

// Show notification
function showNotification(message) {
    const notification = document.getElementById("notification");
    notification.textContent = message;
    
    setTimeout(() => {
        notification.style.display = "block";
    }, 3); 

    
    setTimeout(() => {
        notification.style.display = "none"
    }, 2000);
}

//Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayDeals();
    updateCartCount();
});

// Search Functionality
function filterProducts(searchItem){
    return products.filter(prod => {
        const matches = prod.name.toLowerCase().includes(searchItem.toLowerCase())
        return matches
    })
}

function searchProducts() {
    const searchterm = document.getElementById('searchInput');
    var value = searchterm.value;
    var filteredProducts = filterProducts(value);
    displayProducts(filteredProducts);
}
document.addEventListener('DOMContentLoaded', function(){
    updateCartCount()
    displayProducts(products);
    const searchInput = document.getElementById("searchInput")
    searchInput.addEventListener('input', function(){
        const searchterm = this.value
        const filteredProducts = filterProducts(searchterm)
        console.log(filteredProducts)
        displayProducts(filteredProducts)
    })
})



var cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    function updateCartCount(){
        const totalQuantity = cartItems.reduce((total,item) => total + item.quantity,0)
        document.getElementById("cart-count").textContent= totalQuantity
    }

    function saveCart() {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
    function addToCart(productId){
        const productAdd = products.find(product => 
            product.id === productId)

            if(productAdd) {
                const existingItem = cartItems.find(item => item.id === productId)

                if (existingItem){
                    existingItem.quantity += 1;
                    existingItem.totalPrice = existingItem.price * existingItem.quantity;
                }else{
                    cartItems.push({
                        ...productAdd,
                        quantity: 1,
                        totalPrice: productAdd.price
                    })
                }
                saveCart()
                updateCartCount()
            }
    }