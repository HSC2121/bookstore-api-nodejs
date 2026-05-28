const socket = io();
const productsContainer = document.getElementById("productsContainer");
socket.on("productsUpdated", (products) => {

  productsContainer.innerHTML = "";
  products.forEach(product => {

    productsContainer.innerHTML += `
      <div class="card">

        <h2>${product.title}</h2>

        <p>
          <strong>Category:</strong>
          ${product.category}
        </p>

        <p>
          <strong>Price:</strong>
          $${product.price}
        </p>

        <p>
          <strong>Stock:</strong>
          ${product.stock}
        </p>

        <a href="/products/${product._id}">
          View Details
        </a>

      </div>
    `;

  });
});