const products = [
  {
    code: "ABX78392",
    name: "BPC-157 10mg",
    image: "https://via.placeholder.com/200"
  },
  {
    code: "PQM77218",
    name: "TB-500 10mg",
    image: "https://via.placeholder.com/200"
  }
];

const params = new URLSearchParams(window.location.search);
const code = params.get("code");

const product = products.find(p => p.code === code);

if(product){
  document.getElementById("status").innerText = "✔ Product Verified";
  document.getElementById("productName").innerText = product.name;
  document.getElementById("productImage").src = product.image;
  document.getElementById("code").innerText = product.code;
} else {
  document.getElementById("status").innerText = "❌ Not Verified";
}
