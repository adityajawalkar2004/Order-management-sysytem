
const Api='http://localhost:3000/Employee'

let CustomerDetails=document.getElementById('CustomerDetails')
    CustomerDetails.addEventListener('submit',getCustomerDetails)






// for Adding Customer Detials


function getCustomerDetails(){
    event.preventDefault()
    try {
        let customer_name=CustomerDetails.CName.value
        let mobile_number=+CustomerDetails.CNumber.value
        let products_purchased=CustomerDetails.Cproduct_purchased.value
        let Quantity_Ordered=+CustomerDetails.CQuantity_Ordered.value
        let Total_Amount=+CustomerDetails.CTotal_Amount.value
        let Delivary_Address=CustomerDetails.CDelivary_Address.value
        let Payment_Status=CustomerDetails.CPayment_Status.value
        let Order_Status=CustomerDetails.COrder_Status.value



        let data={
            customer_name,
            mobile_number,
            products_purchased,
            Quantity_Ordered,
            Total_Amount,
            Delivary_Address,
            Payment_Status,
            Order_Status
        }

        AddCustomer(data)

    } catch (error) {
        alert(error)
        console.log(error);
        
    }
}


async function AddCustomer(data){
    try {
        await fetch(`${Api}`,{
            method:'POST',
            body:JSON.stringify(data),
            headers:{
                'content-type':'application/json'
            }
        })
    } catch (error) {
        alert(error)
    }
}








// for updating the status of customer Detials


let UpdateSearchBar=document.getElementById('UpdateSearchBar')
let UpdateDetails=document.getElementById('UpdateDetails')
    UpdateDetails.addEventListener('submit',getUDetails)



    async function getCustomerUpdateDetails(){
        let Uid=UpdateSearchBar.value
        try {
            let data=await fetch(`${Api}/${Uid}`)
            let actualData=await data.json()


            UpdateDetails.COrder_Status.value=actualData.Order_Status
            UpdateDetails.CPayment_Status.value=actualData.Payment_Status
        } catch (error) {
            console.log(error);
            
        }
        }




async function getUDetails(){
    try {
        let Order_Status=UpdateDetails.COrder_Status.value
        let Payment_Status=UpdateDetails.CPayment_Status.value


        let obj={
            Order_Status,Payment_Status
        }
        await fetch(`${Api}/${UpdateSearchBar.value}`,{
            method:'PATCH',
            body:JSON.stringify(obj),
            headers:{
                'content-type':'application/json'
            }
        })
    } catch (error) {
        console.log(error)
    }
}





// for adding customer detials in table format 

let CustomerTable=document.getElementById('CustomerTable')



async function MapCustomerDetails(){
    let customer=await fetch(Api)
    let realcustomer= await customer.json()
    AppendCustomerData(realcustomer)
}

MapCustomerDetails()

function AppendCustomerData(arr){
   
    
    arr.forEach(function(el,i,arr){
        let tr=document.createElement('tr')
    
        let No=document.createElement('td')
            No.innerText=i+1

        let customer_name=document.createElement('td')
            customer_name.innerText=el.customer_name
        
        let mobile_number=document.createElement('td')
            mobile_number.innerText=+el.mobile_number

        let products_purchased=document.createElement('td')
            products_purchased.innerText=el.products_purchased

        let Quantity_Ordered=document.createElement('td')
            Quantity_Ordered.innerText=+el.Quantity_Ordered

        let Total_Amount=document.createElement('td')
            Total_Amount.innerText=+el.Total_Amount

        let Delivary_Address=document.createElement('td')
            Delivary_Address.innerText=el.Delivary_Address
        

        let Payment_Status=document.createElement('td')
            Payment_Status.innerText=el.Payment_Status

        let Order_Status=document.createElement('td')
            Order_Status.innerText=el.Order_Status


        tr.append(No,customer_name,
                        mobile_number,
                        products_purchased,
                        Quantity_Ordered,
                        Total_Amount,
                        Delivary_Address,
                        Payment_Status,
                        Order_Status)
        CustomerTable.append(tr)


    })}



// for searching customer

let selectCustomerNAV=document.getElementById('selectCustomerNAV')
let EmployeeSearchBtn=document.getElementById('EmployeeSearchBtn')
    EmployeeSearchBtn.addEventListener('click',EmployeeSearchCustomer)
let SCustomerbar=document.getElementById('SCustomerbar')
let SearchCustomer=document.getElementById('SearchCustomer')


async function EmployeeSearchCustomer() {
    let type = selectCustomerNAV.value
    let input=SCustomerbar.value

    let data=await fetch(`${Api}?${type}:contains=${input}`)
    let actualData=await data.json()
    
    if(actualData.lenght==0){
        alert('Data Not Found')
    }else{
        CustomerMapData(actualData)
    }
}



function CustomerMapData(arr){
    SearchCustomer.innerText=""


    arr.forEach(function(el,i,arr){
        let div=document.createElement('div')
            div.setAttribute('class','CustomerCard')


        let customer_name=document.createElement('h1')
            customer_name.innerText=`Name : ${el.customer_name}`

        let mobile_number=document.createElement('h3')
            mobile_number.innerText=`phone :${el.mobile_number}`

        let products_purchased=document.createElement('h3')
            products_purchased.innerText=`Product : ${el.products_purchased}`

        let Delivary_Address=document.createElement('h3')
            Delivary_Address.innerText=` Address : ${el.Delivary_Address}`

        let Order_Status=document.createElement('h2')
            Order_Status.innerText=`Status :${el.Order_Status}`
            

        div.append(customer_name,
            mobile_number,
            products_purchased,
            Delivary_Address,
            Order_Status
        )

        SearchCustomer.append(div)

        
    })
}

// for customer sorting



let SortCustomer=document.getElementById('SortCustomer')
    SortCustomer.addEventListener('change',SortingCustomer)


async function SortingCustomer() {
    let value=SortCustomer.value
    let data=await fetch(`${Api}?_sort=${value}`)
    let actualData=await data.json()
    CustomerMapData(actualData)
}




