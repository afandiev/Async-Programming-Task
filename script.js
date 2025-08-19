
document.addEventListener('DOMContentLoaded', () => {
    const dataContainer = document.getElementById('dataContainer');
    const postForm = document.getElementById('postForm');
    const postResponse = document.getElementById('postResponse');

    const fetchProducts = async () => {
        dataContainer.innerHTML = '<p class="col-span-full text-center text-gray-500 animate-pulse">Məlumatlar yüklənir...</p>';
        try {
            const response = await fetch('https://fakestoreapi.com/products/');
            if (!response.ok) {
                throw new Error(`HTTP xətası! Status: ${response.status}`);
            }
            const products = await response.json();
            displayProducts(products);
        } catch (error) {
            console.error('Məlumat gətirilərkən xəta baş verdi:', error);
            dataContainer.innerHTML = `<p class="col-span-full text-center text-red-500">Xəta: ${error.message}. Zəhmət olmasa yenidən cəhd edin.</p>`;
        }
    };

    const displayProducts = (products) => {
        dataContainer.innerHTML = ''; 
        products.forEach(product => {
            dataContainer.appendChild(createProductCard(product));
        });
    };

    const createProductCard = (product) => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105';
        card.innerHTML = `
            <div class="h-48 overflow-hidden flex items-center justify-center bg-gray-200">
                <img src="${product.image}" alt="${product.title}" onerror="this.src='https://placehold.co/150x150?text=Şəkil+yoxdur'" class="object-contain h-full w-full p-4">
            </div>
            <div class="p-4">
                <h3 class="text-lg font-bold text-gray-800 mb-2">${product.title}</h3>
                <p class="text-xl font-bold text-indigo-600 mb-2">$${product.price}</p>
                <p class="text-sm text-gray-500 mb-2">${product.category}</p>
                <p class="text-sm text-gray-600 line-clamp-3">${product.description}</p>
            </div>
        `;
        return card;
    };

    fetchProducts();

    const postProduct = async (event) => {
        event.preventDefault();
        postResponse.innerHTML = '<p class="text-gray-500 animate-pulse">Məlumatlar göndərilir...</p>';

        const newProductData = {
            title: document.getElementById('postTitle').value,
            price: parseFloat(document.getElementById('postPrice').value),
            description: document.getElementById('postDescription').value,
            image: document.getElementById('postImage').value,
            category: document.getElementById('postCategory').value
        };

        try {
            const response = await fetch('https://fakestoreapi.com/products/', {
                method: 'POST',
                body: JSON.stringify(newProductData),
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP xətası! Status: ${response.status}`);
            }

            const result = await response.json();
            postResponse.innerHTML = `
                <h4 class="font-semibold text-green-700 mb-2">Göndərildi!</h4>
                <pre class="overflow-auto bg-gray-50 p-3 rounded-lg text-sm">${JSON.stringify(result, null, 2)}</pre>
            `;
            
            dataContainer.appendChild(createProductCard(result));

            postForm.reset();

        } catch (error) {
            console.error('Məlumat göndərilərkən xəta baş verdi:', error);
            postResponse.innerHTML = `<p class="text-red-500">Xəta: ${error.message}. Zəhmət olmasa yenidən cəhd edin.</p>`;
        }
    };

    postForm.addEventListener('submit', postProduct);
});