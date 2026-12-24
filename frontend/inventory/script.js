
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

let addProductBtn = document.getElementById("addProductBtn");
let productFormPanel = document.getElementById("productFormPanel");

let closeFormBtn = document.getElementById("closeFormBtn");
let cancelFormBtn = document.getElementById("cancelFormBtn");

let productForm = document.getElementById("productForm");
let productTable = document.getElementById("productTable");

let searchInput = document.getElementById("searchInput");
let stockFilter = document.getElementById("stockFilter");

let totalProducts = document.getElementById("totalProducts");
let totalStock = document.getElementById("totalStock");
let lowStock = document.getElementById("lowStock");


// =====================================
// 2. STORE PRODUCTS
// =====================================

// Products will be stored temporarily in this array.

let products = [];

let editingIndex = null;


// =====================================
// 3. OPEN AND CLOSE FORM
// =====================================

// Open form for adding a new product

addProductBtn.addEventListener("click", function () {

    productForm.reset();

    editingIndex = null;

    productFormPanel.classList.remove("hidden");

});


// Close form using cross button

closeFormBtn.addEventListener("click", function () {

    productFormPanel.classList.add("hidden");

});


// Close form using cancel button

cancelFormBtn.addEventListener("click", function () {

    productFormPanel.classList.add("hidden");

});


// =====================================
// 4. CHECK STOCK STATUS
// =====================================

function getStockStatus(stock, reorderLevel) {

    if (stock === 0) {
        return "Out of Stock";
    }

    else if (stock <= reorderLevel) {
        return "Low Stock";
    }

    else {
        return "In Stock";
    }

}


// =====================================
// 5. DISPLAY PRODUCTS IN TABLE
// =====================================

function displayProducts() {

    productTable.innerHTML = "";

    let searchValue = searchInput.value.toLowerCase();

    let filterValue = stockFilter.value;

    products.forEach(function (product, index) {

        let status = getStockStatus(
            product.stock,
            product.reorderLevel
        );

        // Search by product ID or name

        let matchesSearch =
            product.productId.toLowerCase().includes(searchValue) ||
            product.productName.toLowerCase().includes(searchValue);

        // Apply stock filter

        let matchesFilter = true;

        if (filterValue === "in-stock") {
            matchesFilter = status === "In Stock";
        }

        else if (filterValue === "low-stock") {
            matchesFilter = status === "Low Stock";
        }

        else if (filterValue === "out-of-stock") {
            matchesFilter = status === "Out of Stock";
        }

        if (matchesSearch && matchesFilter) {

            let row = productTable.insertRow();

            let values = [
                product.productId,
                product.productName,
                product.batchNumber,
                product.expiryDate,
                product.costPrice,
                product.price,
                product.stock
            ];

            values.forEach(function (value) {

                let cell = row.insertCell();

                cell.textContent = value;

            });


            // Status column

            let statusCell = row.insertCell();

            statusCell.textContent = status;

            if (status === "Low Stock") {
                statusCell.classList.add("low-stock");
            }

            else if (status === "Out of Stock") {
                statusCell.classList.add("out-of-stock");
            }

            else {
                statusCell.classList.add("normal-stock");
            }


            // Actions column

            let actionCell = row.insertCell();

            // Edit button

            let editBtn = document.createElement("button");

            editBtn.textContent = "Edit";

            editBtn.addEventListener("click", function () {

                editingIndex = index;

                document.getElementById("productId").value =
                    product.productId;

                document.getElementById("productName").value =
                    product.productName;

                document.getElementById("category").value =
                    product.category;

                document.getElementById("batchNumber").value =
                    product.batchNumber;

                document.getElementById("expiryDate").value =
                    product.expiryDate;

                document.getElementById("costPrice").value =
                    product.costPrice;

                document.getElementById("price").value =
                    product.price;

                document.getElementById("stock").value =
                    product.stock;

                document.getElementById("reorderLevel").value =
                    product.reorderLevel;

                productFormPanel.classList.remove("hidden");

            });


            // Delete button

            let deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", function () {

                let confirmDelete = confirm(
                    "Are you sure you want to delete this product?"
                );

                if (confirmDelete) {

                    products.splice(index, 1);

                    displayProducts();

                }

            });


            actionCell.appendChild(editBtn);

            actionCell.appendChild(deleteBtn);

        }

    });


    // Update dashboard counters

    updateDashboard();

}


// =====================================
// 6. UPDATE DASHBOARD COUNTERS
// =====================================

function updateDashboard() {

    let productCount = products.length;

    let stockCount = 0;

    let lowStockCount = 0;

    products.forEach(function (product) {

        stockCount += product.stock;

        if (
            product.stock > 0 &&
            product.stock <= product.reorderLevel
        ) {
            lowStockCount++;
        }

    });

    totalProducts.textContent = productCount;

    totalStock.textContent = stockCount;

    lowStock.textContent = lowStockCount;

}


// =====================================
// 7. ADD AND UPDATE PRODUCT
// =====================================

productForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get form values

    let productId = document.getElementById("productId").value.trim();

    let productName = document.getElementById("productName").value.trim();

    let category = document.getElementById("category").value;

    let batchNumber = document.getElementById("batchNumber").value.trim();

    let expiryDate = document.getElementById("expiryDate").value;

    let costPrice = Number(document.getElementById("costPrice").value);

    let price = Number(document.getElementById("price").value);

    let stock = Number(document.getElementById("stock").value);

    let reorderLevel = Number(document.getElementById("reorderLevel").value);


    // Check duplicate Product ID

    let duplicateProduct = products.some(function (product, index) {

        return (
            product.productId.toLowerCase() === productId.toLowerCase() &&
            index !== editingIndex
        );

    });

    if (duplicateProduct) {

        alert("This Product ID already exists!");

        return;

    }


    // Create product object

    let product = {

        productId: productId,
        productName: productName,
        category: category,
        batchNumber: batchNumber,
        expiryDate: expiryDate,
        costPrice: costPrice,
        price: price,
        stock: stock,
        reorderLevel: reorderLevel

    };


    // Add new product or update existing product

    if (editingIndex === null) {

        products.push(product);

        alert("Product added successfully!");

    }

    else {

        products[editingIndex] = product;

        alert("Product updated successfully!");

    }


    // Reset form

    productForm.reset();

    editingIndex = null;

    productFormPanel.classList.add("hidden");


    // Refresh table and dashboard

    displayProducts();

});


// =====================================
// 8. SEARCH FUNCTIONALITY
// =====================================

searchInput.addEventListener("input", function () {

    displayProducts();

});


// =====================================
// 9. STOCK FILTER FUNCTIONALITY
// =====================================

stockFilter.addEventListener("change", function () {

    displayProducts();

});


// =====================================
// 10. INITIAL DISPLAY
// =====================================

displayProducts();
