let product = [
    {
        title: "영원한 사랑",
        price: "",
        image: "https://cs8.pikabu.ru/post_img/big/2016/05/04/10/1462380821160827500.jpg"

    },

    {
        title: "영원한 사랑",
        price: "",
        image: "https://doramy.club/wp-content/uploads/2024/05/praktikuyushhaya-doch-340x470.jpg"
    },
    {
        title: "영원한 사랑",
        price: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTnYvnhqGQC7I0K7idhfpgNpPSKfhYXJt1bQ&s"
    },
    {
        title: "영화 보기 ",
        price: "",
        image: "https://doramy.club/wp-content/uploads/2024/01/veter-podnimaetsya-v-sichzhou-340x470.jpg"
    },

    {
        title: "영원한 사랑",
        price: "",
        image: "https://green-teatv.com/uploads/posts/2023-11/1699298846_legenda_ob_anle.jpg"
    },
    {
        title: "영원한 봄",
        price: "",
        image: "https://doramy.club/wp-content/uploads/2024/06/velikaya-princessa.jpg"
    },
    {
        title: "영원한 봄",
        price: "",
        image: "https://kinogo.ec/uploads/mini/shortphone/6ae/06a332e786ffad0ce979b635d8667.png"
    },
    {
        title: "영원한 봄",
        price: "",
        image: "https://s6.stc.all.kpcdn.net/putevoditel/serialy/wp-content/uploads/2019/09/tild3663-6437-4439-a262-303862396364__183-1024x768.jpg"
    },
    {
        title: "영화 보기",
        price: "",
        image: "https://avatars.mds.yandex.net/get-ott/1652588/2a00000189b0dc08f6b40d60ca631362beca/375x375"
    },
    

]

let result = document.querySelector(".result")
result.innerHTML = product.map((card) => {
    return `<div> 
    <p> ${card.title}  </p>
    <div class="at"> 
    <h3>"영화 보기</h3>
    <img src="${card.image}" alt="${card.title}" />
     <button class= "btn1">바라보다</button>
    
     </div>
     <div class="jazuu">
     <div class="text"> 
    <div class="btn">
     
   <h5> ${card.price}</h5>
    </div>
    
    

   
   
    </div>
    
   
    </div>
    </div>`
})