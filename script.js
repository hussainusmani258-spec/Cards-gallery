 const products = [
      {
        id: 1,
        title: "Wireless Headphones",
        category: "Electronics",
        price: 4500,
        description: "Noise-canceling over-ear headphones with deep bass and 20-hour battery life.",
        image: "https://picsum.photos/seed/p1/400/300"
      },
      {
        id: 2,
        title: "Smart Watch",
        category: "Wearables",
        price: 6200,
        description: "Fitness tracker with heart rate monitor, step counter, and waterproof design.",
        image: "https://picsum.photos/seed/p2/400/300"
      },
      {
        id: 3,
        title: "Minimalist Backpack",
        category: "Accessories",
        price: 3800,
        description: "Durable water-resistant laptop backpack ideal for daily commute and travel.",
        image: "https://picsum.photos/seed/p3/400/300"
      },
      {
        id: 4,
        title: "Mechanical Keyboard",
        category: "Electronics",
        price: 7500,
        description: "Compact RGB mechanical keyboard with tactile switches for fast typing.",
        image: "https://picsum.photos/seed/p4/400/300"
      },
      {
        id: 5,
        title: "Insulated Water Bottle",
        category: "Lifestyle",
        price: 1800,
        description: "Stainless steel leak-proof bottle that keeps drinks cold for 24 hours.",
        image: "https://picsum.photos/seed/p5/400/300"
      },
      {
        id: 6,
        title: "Leather Wallet",
        category: "Accessories",
        price: 2200,
        description: "Slim bifold genuine leather wallet with RFID protection and 6 card slots.",
        image: "https://picsum.photos/seed/p6/400/300"
      },
      {
        id: 7,
        title: "Bluetooth Speaker",
        category: "Electronics",
        price: 3500,
        description: "Portable wireless speaker with crystal clear sound and built-in mic.",
        image: "https://picsum.photos/seed/p7/400/300"
      },
      {
        id: 8,
        title: "Desk Lamp",
        category: "Home & Office",
        price: 2900,
        description: "Adjustable LED desk lamp with 3 brightness levels and eye-care light.",
        image: "https://picsum.photos/seed/p8/400/300"
      },
      {
        id: 9,
        title: "Running Sneakers",
        category: "Footwear",
        price: 5400,
        description: "Lightweight breathable sports shoes designed for comfort and grip.",
        image: "https://picsum.photos/seed/p9/400/300"
      },
      {
        id: 10,
        title: "Sunglasses",
        category: "Fashion",
        price: 1500,
        description: "Classic polarized UV400 sunglasses with a sturdy matte black frame.",
        image: "https://picsum.photos/seed/p10/400/300"
      },
      {
        id: 11,
        title: "Wireless Mouse",
        category: "Electronics",
        price: 1600,
        description: "Ergonomic silent-click mouse with adjustable DPI and USB receiver.",
        image: "https://picsum.photos/seed/p11/400/300"
      },
      {
        id: 12,
        title: "Ceramic Coffee Mug",
        category: "Home & Office",
        price: 950,
        description: "Handcrafted 350ml matte ceramic mug suitable for coffee or tea.",
        image: "https://picsum.photos/seed/p12/400/300"
      }
    ];
       
    const contain = document.getElementById("card-container");

    for(let i=0; i < products.length; i++){
        const item = products[i];
//  ---------------------------------------------------------------
    // -                     XXX                                  -
    // -                     XXX                                  -
//  ---------------------------------------------------------------                                      
        contain.innerHTML +=
        `<div class="card">
        <img src="${item.image}" alt="${item.title}" class="cardsimg">
        <div class="cardbody">
         <span class="category">${item.category}</span>
         <h3>${item.title}</h3>
         <p>${item.description}</p>
         <div class="price">Rs. ${item.price}</div>
        </div>
    </div>`;
    
    }
