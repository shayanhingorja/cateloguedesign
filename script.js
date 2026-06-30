// Smooth reveal animation

const products = document.querySelectorAll(".product");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });
},{
    threshold:0.2
});

products.forEach(product=>{
    observer.observe(product);
});


// Next Product Button

function nextProduct(){

    window.scrollBy({
        top:window.innerHeight,
        behavior:"smooth"
    });

}


// Previous Product Button

function previousProduct(){

    window.scrollBy({
        top:-window.innerHeight,
        behavior:"smooth"
    });

}
