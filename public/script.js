let page = 1;
let searchText = "";
let category = "";


const searchInput = document.getElementById("search");
const productsDiv = document.getElementById("products");
const loading = document.getElementById("loading");
const pageText = document.getElementById("page");


// Debounce function
function debounce(func, delay){
    let timer;

    return function(){
        clearTimeout(timer);

        timer = setTimeout(()=>{
            func();
        }, delay);
    }
}


// Search
searchInput.addEventListener(
    "input",
    debounce(()=>{
        searchText = searchInput.value;
        page = 1;
        loadProducts();
    },500)
);


// Category filter

document.querySelectorAll(".category").forEach(item=>{

    item.addEventListener("change",()=>{

        category = item.checked ? item.value : "";

        page = 1;
        loadProducts();

    });

});



// Fetch API

function loadProducts(){

    loading.style.display="block";


    fetch(
        `/api/products?search=${searchText}&category=${category}&page=${page}&limit=6`
    )
    .then(res=>res.json())

    .then(data=>{


        productsDiv.innerHTML="";


        data.products.forEach(product=>{

            productsDiv.innerHTML += `

            <div class="card">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            </div>

            `;

        });


        pageText.innerText =
        `Page ${data.page} of ${data.totalPages}`;


        loading.style.display="none";

    });

}



// Pagination

function nextPage(){

    page++;

    loadProducts();

}


function previousPage(){

    if(page>1){

        page--;

        loadProducts();

    }

}



loadProducts();