const name = document.getElementById("name");
const category = document.getElementById("category");
const price = document.getElementById("price");
const discount = document.getElementById("discount");
const quantity = document.getElementById("quantity");
const description = document.getElementById("description");
const submit = document.getElementById("submit");
const update = document.getElementById("update");
const tbody = document.getElementById("tbody");
const search = document.getElementById("searchInputs");
let productContainer = [];
let currentProductIndex;

if(localStorage.getItem("products")){
    productContainer = JSON.parse(localStorage.getItem("products"))
    displayProduct();
}

function addProduct() {
  if (
    name.value.trim() === "" ||
    category.value.trim() === "" ||
    price.value.trim() === ""
  ) {
    alert("Please fill in the name, type and price before adding.");
    return;
  }

  const product = {
    name: name.value,
    category: category.value,
    price: price.value,
    discount: discount.value,
    quantity: quantity.value,
    description: description.value,
  };

  productContainer.push(product);
  console.log(productContainer);
  localStorage.setItem("products", JSON.stringify(productContainer));
  displayProduct();
  clearInputs();
}


submit.addEventListener('click', addProduct);

function displayProduct() {
    let zo71a2a = '';
    for (let i = 0; i < productContainer.length; i++) {
        zo71a2a += `
            <tr>
                    <td>${productContainer[i].name}</td>
                    <td>${productContainer[i].category}</td>
                    <td>${productContainer[i].price}</td>
                    <td>${productContainer[i].discount}</td>
                    <td>${productContainer[i].quantity}</td>
                    <td>${productContainer[i].description}</td>
                    <td><button onclick="setForm(${i})" class="btn btn-primary">Update</button></td>
                    <td><button onclick="deleteProduct(${i})" class="btn btn-info">Delete</button></td>
            </tr>
        `;
    }
    document.getElementById("showData").innerHTML = zo71a2a;
}

function deleteProduct(productIndex) {
  productContainer.splice(productIndex, 1);
  localStorage.setItem("products", JSON.stringify(productContainer));
  displayProduct();
}


function clearInputs(){
    name.value = '';
    category.value = '';
    price.value = '';
    discount.value = '';
    quantity.value = '';
    description.value = '';
}


function searchProduct (trem) {
    // if (x.tolowerCase().includes(trem.tolowerCase)){

    // }

    let zo71a2a = "";
    for (let i = 0; i < productContainer.length; i++) {
        if (productContainer[i].name.toLowerCase().includes(trem.toLowerCase())){
        zo71a2a += `
        <tr>
                <td>${productContainer[i].name}</td>
                <td>${productContainer[i].category}</td>
                <td>${productContainer[i].price}</td>
                <td>${productContainer[i].discount}</td>
                <td>${productContainer[i].quantity}</td>
                <td>${productContainer[i].description}</td>
                <td><button class="btn btn-primary">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-info">Delete</button></td>
        </tr>
    `;
        }

    }
    document.getElementById("showData").innerHTML = zo71a2a;
}

search.addEventListener(`input`, ()=>{
    searchProduct(search.value);
});


function setForm(productIndex) {
    currentProductIndex = productIndex;
    name.value = productContainer[productIndex].name;
    category.value = productContainer[productIndex].category;
    price.value = productContainer[productIndex].price;
    discount.value = productContainer[productIndex].discount;
    quantity.value = productContainer[productIndex].quantity;
    description.value = productContainer[productIndex].description;
    submit.classList.add('d-none');
    update.classList.remove('d-none')
}

function updateProduct() {
    productContainer[currentProductIndex].name = name.value;
    productContainer[currentProductIndex].category = category.value;
    productContainer[currentProductIndex].price = price.value;
    productContainer[currentProductIndex].discount = discount.value;
    productContainer[currentProductIndex].quantity = quantity.value;
    productContainer[currentProductIndex].description = description.value;
    submit.classList.remove("d-none");
    update.classList.add("d-none");
    localStorage.setItem("products", JSON.stringify(productContainer));
    displayProduct();
    clearInputs();
}

update.addEventListener("click", updateProduct);