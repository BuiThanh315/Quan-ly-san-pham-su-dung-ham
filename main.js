let productLists = [];
function themSP(){
    let input = document.getElementById("newProduct");
    let productName = input.value.trim();
    productLists.push(productName);
    input.value = "";
    displayProduct();
}
function displayProduct(){
    let listBody = document.getElementById("listBody");
    listBody.innerHTML = "";
    productLists.forEach(function (product, index){
        let row = `<tr>
            <td>${index+1}</td>
            <td>${product}</td>
            <td><button onClick={editProduct(${index})}>Sửa</button> </td>
            <td><button onClick={deleteProduct(${index})}>Xóa</button> </td>
            </tr>`;
        listBody.innerHTML += row;
    });
}
function deleteProduct(index){
    productLists.splice(index, 1);
    displayProduct();
}
function editProduct(index){
    let newProduct = prompt("Nhập tên mới");
    productLists[index] = newProduct.trim();
    displayProduct();
}