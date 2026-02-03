// let txt = document.getElementById('txt');
// if (localStorage.length> 0){
//     txt.value= localStorage.getItem('txt');
// }
// txt.onkeyup = function(){
//     localStorage.setItem('txt', txt.value);
// }
// if(localStorage.length > 0){
//     document.body.style.background =localStorage.color;
// }
// function setcolor(color){
//     document.body.style.background =color;
//     localStorage.setItem('color',color);
// }

// get totale
// creat product
// save data localale storege
// clear data
// read
// count (creat many data)
// update
// delete

let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');


function gettotale(){
    if(price.value != ''){
        let result =(( +price.value) + (+taxes.value )+ (+ads.value )) - (+discount.value);
        total.innerHTML = result;
        total.style.background= 'green';
    }
    else{
        total.innerHTML = '';
        total.style.background= 'red';
    }
    if(price.value == ''){
        total.style.background= 'red';
    }
}
// creat data
let datapro = [];

submit.onclick= function savedata(){
    newpro= {
        title : title.value,
        price : price.value,
        taxes : taxes.value,
        ads : ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count : count.value,
        category:category.value,
    }
    datapro.push(newpro);
}
