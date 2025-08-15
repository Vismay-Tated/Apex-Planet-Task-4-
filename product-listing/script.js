// Data: An array of product objects, including an image path for each
const products = [
    { id: 1, name: 'Wireless Mouse', category: 'peripherals', price: 1150, rating: 4.8, image: 'images/wireless-mouse.jpeg' },
    { id: 2, name: 'Mechanical Keyboard', category: 'peripherals', price: 1500, rating: 4.9, image: 'images/mechanical-keyboard.jpeg' },
    { id: 3, name: 'USB-C Hub', category: 'accessories', price: 350, rating: 4.5, image: 'images/usb-c-hub.jpeg' },
    { id: 4, name: 'Laptop Stand', category: 'accessories', price: 500, rating: 4.6, image: 'images/laptop-stand.jpeg' },
    { id: 5, name: '4K Monitor', category: 'electronics', price: 35000, rating: 4.7, image: 'images/4k-monitor.jpeg' },
    { id: 6, name: 'Noise-Cancelling Headphones', category: 'electronics', price: 2500, rating: 4.9, image: 'images/noise-cancelling-headphones.jpeg' },
    { id: 7, name: 'Webcam 1080p', category: 'peripherals', price: 1000, rating: 4.3, image: 'images/webcam.jpeg' },
    { id: 8, name: 'Portable Power Bank', category: 'accessories', price: 4000, rating: 4.5, image: 'images/power-bank.jpeg' },
    { id: 9, name: 'Gaming Console', category: 'electronics', price: 2500, rating: 5.0, image: 'images/gaming-console.jpeg' },
];

// Get DOM elements for the product list, category filter, and sort options
const productList = document.getElementById('product-list');
const categoryFilter = document.getElementById('category-filter');
const sortBy = document.getElementById('sort-by');

// Function to render products to the page
// It clears the existing products and creates new HTML elements for each product in the provided array
function renderProducts(productsToRender) {
    productList.innerHTML = ''; // Clear existing products
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p class="price">Price: ₹${product.price}</p>
            <p class="rating">Rating: ${product.rating} ⭐</p>
        `;
        productList.appendChild(productCard);
    });
}

// Function to handle both filtering and sorting
// It's called whenever a filter or sort option changes
function filterAndSortProducts() {
    let filtered = [...products]; // Create a copy of the original products array

    // 1. Filtering Logic: Filters products based on the selected category
    const selectedCategory = categoryFilter.value;
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // 2. Sorting Logic: Sorts the filtered products based on the selected criteria
    const sortValue = sortBy.value;
    if (sortValue === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rating-desc') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // 3. Render the final, filtered, and sorted list of products
    renderProducts(filtered);
}

// Add event listeners to the filter and sort dropdowns
// This tells the script to run the filterAndSortProducts function whenever their value changes
categoryFilter.addEventListener('change', filterAndSortProducts);
sortBy.addEventListener('change', filterAndSortProducts);

// Initial call to render the products when the page first loads
filterAndSortProducts();