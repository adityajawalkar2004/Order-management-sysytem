let AllpProducts=document.getElementById('AllProducts')
async function getAllProducts(){
    let data=await fetch('http://localhost:3000/products')
    let actualData=await data .json()
    console.log(actualData.length)
    AllpProducts.innerText=actualData.length
    
}
getAllProducts()



let AllCustomer=document.getElementById('AllCustomer')
async function getAllCustomer(){
    let data=await fetch('http://localhost:3000/Employee')
    let actualData=await data.json()
    AllCustomer.innerText=actualData.length

}
getAllCustomer()

