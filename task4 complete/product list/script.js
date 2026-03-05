let products = [
{name:"Laptop", category:"electronics", price:50000, rating:4.5},
{name:"Mobile", category:"electronics", price:20000, rating:4.2},
{name:"Shirt", category:"clothing", price:1000, rating:3.8},
{name:"Jeans", category:"clothing", price:2000, rating:4.0}
];
function displayProducts(list){

let container = document.getElementById("products");
container.innerHTML="";

list.forEach(product=>{

let div=document.createElement("div");
div.className="product";

div.innerHTML =
"<h3>"+product.name+"</h3>"+
"<p>Category: "+product.category+"</p>"+
"<p>Price: "+product.price+"</p>"+
"<p>Rating: "+product.rating+"</p>";

container.appendChild(div);

});

}

displayProducts(products);
document.getElementById("sortPrice").addEventListener("change", function(){

let value=this.value;
let sorted=[...products];

if(value==="low"){
sorted.sort((a,b)=>a.price-b.price);
}

if(value==="high"){
sorted.sort((a,b)=>b.price-a.price);
}

displayProducts(sorted);

});
