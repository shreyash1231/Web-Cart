const addButtons = document.querySelectorAll('.add-button');
const bundleItemsContainer = document.querySelector('.bundle-items');
const subtotalElem = document.querySelector('.subtotal');
const discountElem = document.querySelector('.discount');
const checkoutButton = document.querySelector('.checkout-button');
const progressBar = document.querySelector('.progress-bar');

let bundle = [];

addButtons.forEach(button => {
  const icon = button.querySelector("span");

  button.addEventListener('click', () => {
    const item = button.closest('.image-item');
    const name = item.dataset.name;
    const price = parseFloat(item.dataset.price);
    const image = item.dataset.image;

    const existing = bundle.find(product => product.name === name);
    if (!existing) {
      bundle.push({ name, price, image, quantity: 1 });
      button.classList.add("clicked");
      button.childNodes[0].textContent = "Added to Bundle ";
      icon.textContent = "✓";
      updateBundle();
    }
  });

  button.addEventListener("contextmenu", e => e.preventDefault());
});

function updateBundle() {
  bundleItemsContainer.innerHTML = '';

  if (bundle.length === 0) {
    bundleItemsContainer.innerHTML = `
      <div class="placeholder"></div>
      <div class="placeholder"></div>
      <div class="placeholder"></div>
    `;
    subtotalElem.textContent = '$0.00';
    discountElem.textContent = '- $0.00 (0%)';
    checkoutButton.textContent = 'Add 3 Items to Proceed';
    progressBar.style.width = '0%';

    addButtons.forEach(button => {
      button.classList.remove("clicked");
      button.childNodes[0].textContent = "Add to Bundle ";
      button.querySelector("span").textContent = "+";
    });
    return;
  }

  let subtotal = 0;

  bundle.forEach((product, index) => {
    subtotal += product.price * product.quantity;

    const itemDiv = document.createElement('div');
    itemDiv.classList.add('bundle-item');
    itemDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="bundle-item-details">
        <span>${product.name}</span>
        <span>$${product.price.toFixed(2)}</span>
        <div class="quantity-controls">
          <button onclick="changeQuantity(${index}, -1)">-</button>
          <span>${product.quantity}</span>
          <button onclick="changeQuantity(${index}, 1)">+</button>
          <span class="remove-btn" onclick="removeItem(${index})">🗑</span>
        </div>
      </div>
    `;
    bundleItemsContainer.appendChild(itemDiv);
  });

  let discount = bundle.length >= 3 ? subtotal * 0.3 : 0;
  discountElem.textContent = `- $${discount.toFixed(2)} (${bundle.length >= 3 ? '30%' : '0%'})`;
  subtotalElem.textContent = `$${(subtotal - discount).toFixed(2)}`;
  checkoutButton.textContent = bundle.length >= 3 ? 'Added to Cart ✓' : `Add ${3 - bundle.length} Items to Proceed`;

  progressBar.style.width = `${Math.min(bundle.length, 3) * 33.33}%`;
}

function changeQuantity(index, change) {
  bundle[index].quantity += change;
  if (bundle[index].quantity <= 0) {
    removeItem(index);
  } else {
    updateBundle();
  }
}

function removeItem(index) {
  const removedProduct = bundle[index];
  bundle.splice(index, 1);
  updateBundle();

  addButtons.forEach(button => {
    const item = button.closest('.image-item');
    if (item.dataset.name === removedProduct.name) {
      button.classList.remove("clicked");
      button.childNodes[0].textContent = "Add to Bundle ";
      button.querySelector("span").textContent = "+";
    }
  });
}
