function loadPage(page) {
    fetch(page)
        .then(res => res.text())
        .then(data => {
            document.getElementById("content").innerHTML = data

            if (page.includes("products")) {
                mehsullariGetir()
            }
        })
        .catch(err => console.log("Xeta:", err));
}

function mehsullariGetir() {
    fetch("data/product.json")
        .then(res => res.json())
        .then(data => {
            let html = ""

            data.forEach(item => {
                html += `
                <div style="border:1px solid #ddd; padding:10px; margin:10px">
                        <img src="${item.image}" width="150">
                        <h3>${item.name}</h3>
                        <p>${item.category}</p>
                        <b>$${item.price}</b>
                        <br>
                        <button onclick="addToCart('${item.name}')">Add to cart</button>
                </div>
                `
            });

            document.getElementById("products").innerHTML = html
        })
}

let sebet = []

function sebetElaveEt(ad) {
    sebet.push(ad)
    alert(ad + " sebete elave olundu")
}