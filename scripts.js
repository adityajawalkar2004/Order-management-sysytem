const productApi='http://localhost:3000/products'

let AddProducts=document.getElementById('AddProducts')
    AddProducts.addEventListener('submit',getProductsDetails)

// for Adding the Products

    function getProductsDetails(){
        event.preventDefault()
        try {
                
        let name=AddProducts.Pname.value
        let brand=AddProducts.Pbrand.value
        let category=AddProducts.Pcategory.value
        let price=+AddProducts.Pprice.value
        let quantity=+AddProducts.Pquantity.value
        let image=AddProducts.Pimage.value
        let status=AddProducts.Pstatus.value



        let data={
            name,brand,category,price,quantity,image,status
        }
        
        AddObject(data)
            }
             catch (error) {
                alert(error);
                
             }
    }


     async function AddObject(data){
        try {
            await fetch("http://localhost:3000/products",{
                method:"POST",
                body:JSON.stringify(data),
                headers:{
                    'content-type':"application/json"
                }
            })
        } catch (error) {
            console.log(error);
            
        }
     }


    //  for updating

let UpdateBox=document.getElementById('UpdateBox')
let UpdateProductsDetails=document.getElementById('UpdateProductsDetails')
     UpdateProductsDetails.addEventListener('submit',getDetials)

    async function getupdateDetails(){
        let Pid=UpdateBox.value
        try {
            let data=await fetch(`http://localhost:3000/products/${Pid}`)
            let actualData= await data.json()


            UpdateProductsDetails.Pname.value=actualData.name
            UpdateProductsDetails.Pprice.value=actualData.price
            UpdateProductsDetails.Pquantity.value=actualData.quantity
            UpdateProductsDetails.Pstatus.value=actualData.status

        } catch (error) {
            alert(error)
        }
    }


    async function getDetials() {
        try {

            let name=UpdateProductsDetails.Pname.value
            let price=UpdateProductsDetails.Pprice.value
            let quantity=UpdateProductsDetails.Pquantity.value
            let status=UpdateProductsDetails.Pstatus.value

            let obj={
                name,price,quantity,status
            }
            await fetch(`http://localhost:3000/products/${UpdateBox.value}`,{
                method:'PATCH',
                body:JSON.stringify(obj),
                headers:{
                    "content-type":"application/json"
                }
            })

        } catch (error) {
            alert(error)
        }
        
    }

// for searching the products



let selectNAV=document.getElementById('selectNAV')
let Sbar=document.getElementById('Sbar')
let AdminSerchBtn=document.getElementById('AdminSerchBtn')
    AdminSerchBtn.addEventListener('click',SerchProductData)
let serchItem=document.getElementById('serchItem')




async function SerchProductData() {
    let type=selectNAV.value
    let input=Sbar.value

    let data=await fetch(`${productApi}?${type}:contains=${input}`)
    let actualData=await data.json()

    if(actualData.length==0){
        alert('Data not found')
    }else{
        serchmapdata(actualData)
        
    }
}


function serchmapdata(arr){
    serchItem.innerText=""

    arr.forEach(function(el,i,arr){
        let div=document.createElement("div")
            div.setAttribute("class","Scards")

        let image=document.createElement("img")
            image.src=el.image
        

        let name=document.createElement('h3')
            name.innerText=el.name
        
        let category=document.createElement('h4')
            category.innerText=el.category
        
        let price=document.createElement('h2')
            price.innerText=`₹${+el.price}`
        
        let status=document.createElement('h4')
            status.innerText=el.status


        div.append(image,name,category ,price , status)
        serchItem.append(div)
    })
}
// for deleting the products



let deleteInpBox=document.getElementById('deleteInpBox')
let DeleteBtn=document.getElementById('DeleteBtn')
    DeleteBtn.addEventListener('click',deleProduct)


    async function deleProduct() {
        try {   
            await fetch(`http://localhost:3000/products/${deleteInpBox.value}`,{
                method:"delete"
            })
        } catch (error) {
            alert(error)
        }
        
    }


// for mapping

let Container=document.getElementById('Container')

async function mapProduct() {
    let product=await fetch('http://localhost:3000/products')
    let realProduct= await product.json()
    appendProduct(realProduct)
}

mapProduct()

function appendProduct(arr){
    arr.forEach(function(el,i,arr){
        let div=document.createElement('div')
            div.setAttribute("class",'card')

        let image=document.createElement('img')
            image.src=el.image

        let name=document.createElement('h3')
            name.innerText=el.name
        
        let category=document.createElement('h4')
            category.innerText=el.category
        
        let price=document.createElement('h2')
            price.innerText=`₹${+el.price}`
        
        let status=document.createElement('h4')
            status.innerText=el.status


        div.append(image,name,category ,price , status)
        Container.append(div)

    })

}
