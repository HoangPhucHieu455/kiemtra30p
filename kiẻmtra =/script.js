function renderProducts(){

    productList.innerHTML = ""

    products.forEach((product,index)=>{

        const row = `
        <tr>
            <td>${index+1}</td>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.price.toLocaleString()} đ</td>
            <td>
                <button onclick="editProduct(${index})">Sửa</button>
                <button onclick="deleteProduct(${index})">Xóa</button>
            </td>
        </tr>
        `

        productList.innerHTML += row
    })
}

function deleteProduct(index){

    if(confirm("Bạn có chắc muốn xóa?")){
        products.splice(index,1)
        renderProducts()
    }

}

function editProduct(index){

    const product = products[index]

    document.getElementById("id").value = product.id
    document.getElementById("name").value = product.name
    document.getElementById("price").value = product.price

    products.splice(index,1)

    renderProducts()
}
let products = []

const form = document.getElementById("productForm")
const productList = document.getElementById("productList")

form.addEventListener("submit", function(e){
    e.preventDefault()

    const id = document.getElementById("id").value.trim()
    const name = document.getElementById("name").value.trim()
    const price = document.getElementById("price").value.trim()

    if(id === ""){
        alert("Mã sản phẩm không được để trống!")
        return
    }

    if(products.find(p => p.id === id)){
        alert("Mã sản phẩm đã tồn tại!")
        return
    }

    if(name === ""){
        alert("Tên sản phẩm không được để trống!")
        return
    }

    if(name.length < 3){
        alert("Tên sản phẩm phải có ít nhất 3 ký tự!")
        return
    }

    if(price === ""){
        alert("Giá sản phẩm không được để trống!")
        return
    }

    if(price <= 0 || price < 1000){
        alert("Giá sản phẩm phải là số dương và tối thiểu 1000!")
        return
    }

    const product = {
        id,
        name,
        price: Number(price)
    }

    products.push(product)

    renderProducts()

    form.reset()

    alert("Thêm sản phẩm thành công!")
})

