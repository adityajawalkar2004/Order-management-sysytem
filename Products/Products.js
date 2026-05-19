// const { act } = require("react")

const API=('http://localhost:3000/products')





// this is container
let ProductsContainer=document.getElementById('ProductsContainer')

// for maping product in products.html

async function mapItem() {
    let product=await fetch(`${API}`)
    let realProduct= await product.json()
    appendItem(realProduct)
}

mapItem()


function appendItem(arr){
    ProductsContainer.innerHTML=""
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
            price.innerText=`₹${el.price}`
        
        let status=document.createElement('h4')
            status.innerText=el.status


        div.append(image,name,category ,price , status)
        ProductsContainer.append(div)
    })
}

// this is select button that we cam select price , name, category
let selectFilterType=document.getElementById('selectFilterType')
// this is searchbar that we need to enter the criteria
let Fbar=document.getElementById('Fbar')
// this is for sorting
let selectCriteriaType=document.getElementById('selectCriteriaType')
// this is filter button
let AdminFilterBtn=document.getElementById('AdminFilterBtn')
    AdminFilterBtn.addEventListener('click',SearchFilterData)
async function SortCustomerproducts(){
    let value=selectSortNAV.value
    let data=await fetch(`${API}?_sort=${value}`)
    let actualData=await data.json()
    appendItem(actualData)
}


async function SearchFilterData(){
    let ftype=selectFilterType.value
    let fcriteria=selectCriteriaType.value
    let finputType=Fbar.value


    let item=await fetch(`${API}?${ftype}:${fcriteria}=${finputType}`)
    let actualItem=await item.json()

    if(actualItem.length==0){
        alert('Product not Found')
    }else{
        appendItem(actualItem)
    }
}



// for sorting


let sortProduct=document.getElementById('sortProduct')
    sortProduct.addEventListener('change',sortProducts)

async function sortProducts(){
    let value=sortProduct.value
    let data=await fetch(`${API}?_sort=${value}`)
    let actualData=await data.json()

    appendItem(actualData)
}




// for pagination


let PaginationBtn=document.getElementById('PaginationBtn')
const perPage=6
let flag=true


async function getItemInPage(pageno){
    let data=await fetch(`${API}?_page=${pageno}&_per_page=${perPage}`)
    let actualData=await  data.json()
    
    appendItem(actualData.data)
    if(flag){
        makeBtn()
        flag=false
    } 
}
getItemInPage(1)



// for button

function makeBtn(count){
    for( let i=1 ; i<=count ; i++){
        let btn=document.createElement('button')
            btn.setAttribute('class','btn')
            btn.innerText=i
            btn.value=i
            btn.addEventListener('click',paginate)
            PaginationBtn.append(btn)
    }
}

makeBtn(3)


function paginate(event){
    let val=event.target.value
    getItemInPage(val)
    
}



