// Sample data for HomeStyler website
// This simulates data that would typically come from JSON/TXT files or a database

const designsData = [
  {
    id: 1,
    name: "Modern Living Room",
    category: "living-room",
    price: 2500,
    image: "./images/designStyle/card1.jpeg",
    description: "Contemporary design with clean lines and neutral colors",
    style: "Contemporary",
    products: ["Modern Sofa", "Coffee Table", "Floor Lamp", "Wall Art"],
    detailLink: "./design/cart1.html",
  },
  {
    id: 2,
    name: "Elegant Kitchen",
    category: "kitchen",
    price: 4200,
    image: "./images/designStyle/card2.jpeg",
    description:
      "Sophisticated kitchen with marble countertops and premium appliances",
    style: "Elegant",
    products: ["Kitchen Island", "Bar Stools", "Pendant Lights", "Backsplash"],
    detailLink: "./design/cart2.html",
  },
  {
    id: 3,
    name: "Cozy Bedroom",
    category: "bedroom",
    price: 1800,
    image: "./images/designStyle/card3.jpeg",
    description:
      "Warm and inviting bedroom with soft textures and warm lighting",
    style: "Contemporary",
    products: ["Platform Bed", "Nightstands", "Table Lamps", "Area Rug"],
    detailLink: "./design/cart3.html",
  },
  {
    id: 4,
    name: "Luxury Bathroom",
    category: "bathroom",
    price: 3500,
    image: "./images/designStyle/card4.jpeg",
    description:
      "Spa-like bathroom with premium fixtures and natural materials",
    style: "Elegant",
    products: ["Freestanding Tub", "Vanity", "Mirror", "Lighting"],
    detailLink: "./design/cart4.html",
  },
  {
    id: 5,
    name: "Minimalist Living",
    category: "living-room",
    price: 2100,
    image: "./images/designStyle/card5.jpeg",
    description: "Clean, minimalist design with focus on functionality",
    style: "Contemporary",
    products: ["Sectional Sofa", "Side Tables", "Floor Lamp", "Plants"],
    detailLink: "./design/cart5.html",
  },
  {
    id: 6,
    name: "Rustic Kitchen",
    category: "kitchen",
    price: 3800,
    image: "./images/designStyle/card6.jpeg",
    description: "Wood kitchen cabinets. Brick wall. Floor to ceiling windows.",
    style: "Rustic",
    products: [
      "Wood Cabinets",
      "Farmhouse Sink",
      "Open Shelving",
      "Bar Stools",
    ],
    detailLink: "./design/cart6.html",
  },
  {
    id: 7,
    name: "Living Room",
    category: "living-room",
    price: 2500,
    image: "./images/designStyle/card7.webp",
    description: "Contemporary design with clean lines and neutral colors",
    style: "Contemporary",
    products: ["Modern Sofa", "Coffee Table", "Floor Lamp", "Wall Art"],
    detailLink: "./design/cart7.html",
  },
  {
    id: 8,
    name: "Luxury Kitchen",
    category: "kitchen",
    price: 4200,
    image: "./images/designStyle/card8.jpeg",
    description:
      "Modern, luxury kitchen with built in wooden cabinet, cupboard, white top island, pendant light and dining table, chairs in sunlight.",
    style: "Luxury",
    products: ["Kitchen Island", "Bar Stools", "Pendant Lights", "Backsplash"],
    detailLink: "./design/cart8.html",
  },
  {
    id: 9,
    name: "Cozy Bedroom",
    category: "bedroom",
    price: 1800,
    image: "./images/designStyle/card9.jpeg",
    description: "Teen bedroom nicely arranged.",
    style: "Contemporary",
    products: ["Platform Bed", "Nightstands", "Table Lamps", "Area Rug"],
    detailLink: "./design/cart9.html",
  },
  {
    id: 10,
    name: "Luxury Bathroom",
    category: "bathroom",
    price: 3500,
    image: "./images/designStyle/card10.jpeg",
    description:
      "Indulge in timeless elegance with a luxury bathroom that blends comfort, style, and sophistication.",
    style: "Elegant",
    products: ["Freestanding Tub", "Vanity", "Mirror", "Lighting"],
    detailLink: "./design/cart10.html",
  },
  {
    id: 11,
    name: "Mindful Living",
    category: "living-room",
    price: 2100,
    image: "./images/designStyle/card11.jpeg",
    description:
      "Mindful Living is about embracing the present moment with balance, clarity, and peace.",
    style: "Contemporary",
    products: ["Sectional Sofa", "Side Tables", "Floor Lamp", "Plants"],
    detailLink: "./design/cart11.html",
  },
  {
    id: 12,
    name: "Rustic Kitchen",
    category: "kitchen",
    price: 3800,
    image: "https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg",
    description:
      "Stylish and cozy scandinavian dining room and kitchen with design family table, chairs and lamp.",
    style: "Rustic",
    products: [
      "Wood Cabinets",
      "Farmhouse Sink",
      "Open Shelving",
      "Bar Stools",
    ],
    detailLink: "./product/cart1.html",
  },
];

const productsData = [
  // Furniture
  {
    id: 101,
    name: "Modern Sectional Sofa",
    category: "furniture",
    subcategory: "sofas",
    price: 1299,
    rating: 4.8,
    reviews: 156,
    image: "./images/product/card1.jpeg",
    description: "Comfortable sectional sofa with premium fabric upholstery",
    detailLink: "./product/cart1.html",
  },
  {
    id: 102,
    name: "Oak Dining Table",
    category: "furniture",
    subcategory: "tables",
    price: 899,
    rating: 4.6,
    reviews: 89,
    image: "./images/product/card2.jpeg",
    description: "Solid oak dining table that seats 6 people comfortably",
    detailLink: "./product/cart2.html",
  },
  {
    id: 103,
    name: "Ergonomic Office Chair",
    category: "furniture",
    subcategory: "chairs",
    price: 449,
    rating: 4.7,
    reviews: 203,
    image: "./images/product/card3.jpeg",
    description:
      "Ergonomic office chair with lumbar support and adjustable height",
    detailLink: "./product/cart3.html",
  },
  {
    id: 104,
    name: "Platform Bed Frame",
    category: "furniture",
    subcategory: "beds",
    price: 699,
    rating: 4.5,
    reviews: 124,
    image: "./images/product/card4.jpeg",
    description: "Modern platform bed frame with built-in nightstands",
    detailLink: "./product/cart4.html",
  },

  // Lighting
  {
    id: 201,
    name: "Crystal Chandelier",
    category: "lighting",
    subcategory: "ceiling",
    price: 1599,
    rating: 4.9,
    reviews: 67,
    image: "./images/product/card5.jpeg",
    description: "Elegant crystal chandelier perfect for dining rooms",
    detailLink: "./product/cart5.html",
  },
  {
    id: 202,
    name: "Modern Floor Lamp",
    category: "lighting",
    subcategory: "floor",
    price: 299,
    rating: 4.4,
    reviews: 145,
    image: "./images/product/card6.jpeg",
    description: "Sleek floor lamp with adjustable brightness settings",
    detailLink: "./product/cart6.html",
  },
  {
    id: 203,
    name: "Pendant Light Set",
    category: "lighting",
    subcategory: "ceiling",
    price: 399,
    rating: 4.6,
    reviews: 98,
    image: "./images/product/card7.jpeg",
    description: "Set of 3 pendant lights ideal for kitchen islands",
    detailLink: "./product/cart7.html",
  },

  // Decor
  {
    id: 301,
    name: "Persian Area Rug",
    category: "decor",
    subcategory: "rugs",
    price: 799,
    rating: 4.7,
    reviews: 112,
    image: "./images/product/card8.jpeg",
    description: "Handwoven Persian rug with intricate patterns",
    detailLink: "./product/cart8.html",
  },
  {
    id: 302,
    name: "Abstract Wall Art",
    category: "decor",
    subcategory: "wall-art",
    price: 249,
    rating: 4.3,
    reviews: 78,
    image: "./images/product/card9.jpeg",
    description: "Modern abstract wall art set of 3 pieces",
    detailLink: "./product/cart9.html",
  },
  {
    id: 303,
    name: "Velvet Throw Pillows",
    category: "decor",
    subcategory: "cushions",
    price: 89,
    rating: 4.5,
    reviews: 234,
    image: "./images/product/card10.jpeg",
    description: "Set of 4 luxurious velvet throw pillows",
    detailLink: "./product/cart10.html",
  },

  // Kitchen
  {
    id: 401,
    name: "Marble Kitchen Island",
    category: "kitchen",
    subcategory: "islands",
    price: 2299,
    rating: 4.8,
    reviews: 45,
    image: "./images/product/card11.jpeg",
    description: "Beautiful marble-top kitchen island with storage",
    detailLink: "./product/cart11.html",
  },
  {
    id: 402,
    name: "Farmhouse Sink",
    category: "kitchen",
    subcategory: "sinks",
    price: 899,
    rating: 4.6,
    reviews: 87,
    image: "./images/product/card12.jpeg",
    description: "Classic farmhouse apron sink in white ceramic",
    detailLink: "./product/cart12.html",
  },
  {
    id: 403,
    name: "Vintage Kitchen Charm",
    category: "kitchen",
    subcategory: "charm",
    price: 4200,
    rating: 4.6,
    reviews: 87,
    image: "./images/product/card13.jpeg",
    description:
      "Sunlit mint-green kitchen with a pink mixer and yellow countertop evokes the warm nostalgia of 1950s home baking.",
    detailLink: "./product/cart13.html",
  },
  {
    id: 404,
    name: " Kitchen Interior",
    category: "kitchen",
    subcategory: "charm",
    price: 4200,
    rating: 3.6,
    reviews: 77,
    price: 3900,
    image: "./images/product/card14.jpeg",
    description:
      "A vintage turquoise refrigerator stands in a cozy kitchen bathed in warm sunlight through a window.",
    detailLink: "./product/cart14.html",
  },

  // Bathroom
  {
    id: 501,
    name: "Freestanding Bathtub",
    category: "bathroom",
    subcategory: "bathtubs",
    price: 1899,
    rating: 4.9,
    reviews: 34,
    image: "./images/product/card15.jpeg",
    description: "Luxury freestanding bathtub with modern design",
    detailLink: "./product/cart15.html",
  },
  {
    id: 502,
    name: "Bathroom Vanity",
    category: "bathroom",
    subcategory: "vanities",
    price: 1299,
    rating: 4.7,
    reviews: 56,
    image: "./images/product/card16.jpeg",
    description: "Double sink bathroom vanity with marble countertop",
    detailLink: "./product/cart6.html",
  },
];

const designersData = [
  {
    id: 1,
    name: "Sarah Johnson",
    specialty: "Modern & Contemporary",
    experience: 8,
    rating: 4.9,
    reviews: 127,
    rate: 150,
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    description:
      "Specializes in creating clean, modern spaces with functional design",
    portfolio: ["Living Rooms", "Kitchens", "Offices"],
    location: "New York, NY",
  },
  {
    id: 2,
    name: "Michael Chen",
    specialty: "Luxury & Elegant",
    experience: 12,
    rating: 4.8,
    reviews: 89,
    rate: 200,
    image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg",
    description:
      "Expert in high-end residential and commercial interior design",
    portfolio: ["Bedrooms", "Bathrooms", "Hotels"],
    location: "Los Angeles, CA",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    specialty: "Rustic & Traditional",
    experience: 6,
    rating: 4.7,
    reviews: 156,
    rate: 125,
    image: "https://images.pexels.com/photos/1181681/pexels-photo-1181681.jpeg",
    description:
      "Creates warm, inviting spaces with natural materials and textures",
    portfolio: ["Kitchens", "Living Rooms", "Cabins"],
    location: "Austin, TX",
  },
  {
    id: 4,
    name: "David Thompson",
    specialty: "Minimalist & Scandinavian",
    experience: 10,
    rating: 4.9,
    reviews: 203,
    rate: 175,
    image: "https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg",
    description:
      "Focuses on clean lines, functionality, and sustainable design",
    portfolio: ["Apartments", "Offices", "Studios"],
    location: "Seattle, WA",
  },
  {
    id: 5,
    name: "Lisa Park",
    specialty: "Eclectic & Bohemian",
    experience: 7,
    rating: 4.6,
    reviews: 98,
    rate: 140,
    image: "https://images.pexels.com/photos/1181684/pexels-photo-1181684.jpeg",
    description:
      "Creates unique, personalized spaces with bold colors and patterns",
    portfolio: ["Bedrooms", "Studios", "Cafes"],
    location: "Portland, OR",
  },
  {
    id: 6,
    name: "Robert Wilson",
    specialty: "Industrial & Urban",
    experience: 9,
    rating: 4.8,
    reviews: 134,
    rate: 160,
    image: "https://images.pexels.com/photos/1181688/pexels-photo-1181688.jpeg",
    description:
      "Specializes in industrial design with urban contemporary elements",
    portfolio: ["Lofts", "Offices", "Restaurants"],
    location: "Chicago, IL",
  },
];

// Populate Design function (accepts any array)
function populateDesigns(data) {
  currentDesigns = data; // update global
  const designGallery = $("#designGallery");
  let html = "";

  data.forEach((design) => {
    html += `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="card design-card h-100" data-category="${design.category}">
          <div class="position-relative">
            <img src="${design.image}" class="card-img-top" alt="${
      design.name
    }">
            <span class="badge category-badge position-absolute top-0 end-0 m-2">
              ${design.style}
            </span>
          </div>
          <div class="card-body">
            <h5 class="card-title">${design.name}</h5>
            <p class="card-text">${design.description}</p>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <p class="price">$${design.price.toLocaleString()}</p>
              <p>${design.category.replace("-", " ")}</p>
            </div>
            <div class="mb-2">
              <p>Products used:</p>
              <div class="mt-1 product-used">
                ${design.products
                  .map(
                    (product) => `<p class="badge bg-light me-1">${product}</p>`
                  )
                  .join("")}
              </div>
            </div>
          <button class="btn btn-primary detail-btn btn-sm w-100" id=${
            design.id
          }'">
            <i class="fas fa-eye me-2 "></i>
             <a href="${design.detailLink}">View Details</a>
          </button>
          </div>
        </div>
      </div>
    `;
  });

  designGallery.html(html);
}

// Function to populate products
function populateProducts() {
  const productsGrid = $("#productsGrid");
  let html = "";

  productsData.forEach((product) => {
    const stars =
      "★".repeat(Math.floor(product.rating)) +
      "☆".repeat(5 - Math.floor(product.rating));

    html += `
            <div class="col-lg-3 col-md-6 mb-4">
                <div class="card product-card h-100" data-category="${
                  product.category
                }" data-id="${product.id}">
                    <div class="position-relative w-100 h-100">
                        <img src="${product.image}" class="card-img-top" alt="${
      product.name}">
                        <button class="wishlist-btn" data-id="${product.id}">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                    <div class="card-body">
                        <h6 class="card-title">${product.name}</h6>
                        <p class="card-text small">${product.description}</p>
                        <div class="product-rating mb-2" data-rating="${
                          product.rating
                        }">
                            <span style="color: #DAA520;">${stars}</span>
                            <small class="ms-1">(${product.reviews})</small>
                        </div>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="product-price">$${product.price.toLocaleString()}</span>
                            <button class="btn btn-outline-primary btn-sm">
                                <i class="fas fa-shopping-cart me-1"></i>
                                 <a class="product-btn" href="${product.detailLink}">Add</a>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
  });

  productsGrid.html(html);
}

// Function to populate designers
function populateDesigners() {
  const designersGrid = $("#designersGrid");
  let html = "";

  designersData.forEach((designer) => {
    const stars =
      "★".repeat(Math.floor(designer.rating)) +
      "☆".repeat(5 - Math.floor(designer.rating));

    html += `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="card designer-card h-100">
                    <div class="card-body text-center">
                        <img src="${
                          designer.image
                        }" class="designer-avatar" alt="${designer.name}">
                        <h5 class="card-title">${designer.name}</h5>
                        <p class="text-primary fw-bold">${
                          designer.specialty
                        }</p>
                        <p class="card-text">${designer.description}</p>
                        
                        <div class="designer-rating mb-3">
                            <span style="color: #DAA520;">${stars}</span>
                            <small class="ms-1">(${
                              designer.reviews
                            } reviews)</small>
                        </div>
                        
                        <div class="mb-3">
                            <p>Portfolio:</p>
                            <div class="mt-1 product-used">
                                ${designer.portfolio
                                  .map(
                                    (item) =>
                                      `<p class="badge bg-light me-1">${item}</p>`
                                  )
                                  .join("")}
                            </div>
                        </div>
                        
                        <div class="mb-3">
                            <div class="designer-rate">$${
                              designer.rate
                            }/hour</div>
                            <p>${designer.experience} years experience</p>
                        </div>
                        
                        <div class="mb-3">
                            <p>
                                <i class="fas fa-map-marker-alt me-1"></i>
                                ${designer.location}
                            </p>
                        </div>
                        
                        <button class="btn btn-primary w-100">
                            <i class="fas fa-envelope me-2"></i>Contact Designer
                        </button>
                    </div>
                </div>
            </div>
        `;
  });

  designersGrid.html(html);
}

// Initialize data when document is ready
$(document).ready(function () {
  populateDesigns(designsData);
  populateProducts();
  populateDesigners();

  console.log("📊 Sample data loaded successfully!");
});
