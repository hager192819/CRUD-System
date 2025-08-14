var titleInput = document.getElementById("titleInput")
var priceInput = document.getElementById("priceInput")
var countInput = document.getElementById("countInput")
var categoryInput = document.getElementById("categoryInput")
var addBtn = document.getElementById("addBtn")
var deleteAllBtn = document.getElementById("deleteAllBtn")
var productsTableBody = document.getElementById("productsTableBody")
var updateBtn = document.getElementById("updateBtn")
let mood = 'add'


var allProducts = []

if (localStorage.getItem("allProducts") != null) {
    allProducts = JSON.parse(localStorage.getItem("allProducts"))
    displayAllProducts()
}




function addProduct() {
    var product = {
        name: titleInput.value,
        price: priceInput.value,
        count: Number(countInput.value),
        category: categoryInput.value
    }

    for (let i = 0; i < product.count; i++) {

        allProducts.push(product)
        localStorage.setItem("allProducts", JSON.stringify(allProducts))

    }

    deleteAllBtn.innerHTML = `Delete all ( ${allProducts.length} )`

    clearInputs()
    displayAllProducts()
    console.log(allProducts);



}

function clearInputs() {
    titleInput.value = null
    priceInput.value = null
    countInput.value = null
    categoryInput.value = null
}

function displayAllProducts() {
    deleteAllBtn.innerHTML = `Delete all ( ${allProducts.length} )`
    var cartona = ''

    for (let i = 0; i < allProducts.length; i++) {

        cartona += `
        
        <tr>
          <td>${i}</td>
          <td>${allProducts[i].name}</td>
          <td>${allProducts[i].price}</td>
          <td>${allProducts[i].category}</td>
          <td><button class="btn btn-success btn-sm me-2" onclick="updateProduct(${i})"> <i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})"><i class="fa-solid fa-trash"></i></button></td>

        </tr>
        
        `

    }
    productsTableBody.innerHTML = cartona
}

function deleteProduct(index) {
    allProducts.splice(index, 1)
    localStorage.setItem("allProducts", JSON.stringify(allProducts))
    displayAllProducts()
}

var updatedProduct;
function updateProduct(index) {

    updatedProduct = index;
    titleInput.value = allProducts[index].name;
    priceInput.value = allProducts[index].price;
    categoryInput.value = allProducts[index].category;
    document.getElementById("countInputDiv").style.display = 'none';
    addBtn.style = " display: none;"
    updateBtn.style = "display: Block;"


}

function updateProductBtn(updatedProduct) {

    console.log(updatedProduct);
    
    allProducts[updatedProduct].name = titleInput.value
    allProducts[updatedProduct].price = priceInput.value
    allProducts[updatedProduct].category = categoryInput.value

    localStorage.setItem("allProducts", JSON.stringify(allProducts))
    addBtn.style = " display: block;"
    updateBtn.style = "display: none;"
    
    clearInputs()
    displayAllProducts()

}

function deleteAllProducts() {
    allProducts = []
    localStorage.clear()
    displayAllProducts()

}


function searchProduct(inputValue) {
    var cartona = ''
    for (let i = 0; i < allProducts.length; i++) {

        if (allProducts[i].name.toLowerCase().startsWith(inputValue.toLowerCase())) {
            cartona += `
            <tr>
                            <td>${i}</td>
                            <td>${allProducts[i].name.replace(inputValue, `<span class="text-danger fs-5">${inputValue}</span>`)}</td>
                            <td>${allProducts[i].price}</td>
                            <td>${allProducts[i].category}</td>
                            <td><button class="btn btn-success btn-sm text-white me-2" onclick="updateProduct(${i})"> <i class="fa-solid fa-pen"></i></button>
                            <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})"><i class="fa-solid fa-trash"></i></button></td>

            </tr>
    
    `
        }

    }
    productsTableBody.innerHTML = cartona;

}
