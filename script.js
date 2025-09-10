const swiper=new Swiper('.swiper',{
    loop:true,

    pagenation:{
        el:'.swiper-pagenation',
        clickable:true,
    },

    navigation:{
        nextEl:'.swiper-button-next',
        prevEl:'.swiper-button-prev',
    },


})

let nav=document.querySelector("#navigation");
let btn=document.querySelector(".navi-button");
// let mask=document.querySelector("#mask");

btn.onclick=()=>{
    nav.classList.toggle("open");
};



// mask.onclick=()=>{
//     nav.classList.toggle("open");

// }