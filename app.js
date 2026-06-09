fetch('https://randomuser.me/api/')
.then(res => res.json())
.then(data => {
    console.log(data);  
    let user = data.results[0]; 
    let profileImg = document.getElementById("profile-img");
    let profileName = document.getElementById("profile-name");
    let profileCountry = document.getElementById("profile-country");
    profileImg.src=user.picture.large;
    profileName.textContent = `${user.name.first} ${user.name.last}`;  
    profileCountry.textContent = ` Ölkə: ${user.location.country}`; 
})
 







































//kalendarda is gunu ve qeyri is gunu
// let inp=document.querySelector("input");
// let p=document.querySelector("p");
// inp.addEventListener("change",()=>{
//    // console.log(inp.value);

// fetch(`https://isdayoff.ru/${inp.value}`)
// .then(res=>res.json())
// .then(data=>{
//    // console.log((data));
//    if(data==0){
//        p.textContent="is gunu"
      
//    }
//    else if(data==1){
//        p.textContent="qeyri"
//    }
//    else{
//     alert("xeta")
//    }
   
// })
// })

 
//linke klik=xeberler
//  fetch(' https://content.guardianapis.com/search?api-key=cb46f6b5-94ac-4f0d-a41e-d8538d242414')
//  .then(res=>res.json())
//  .then(data=>{
//    data.response.results.map(news=>{
//       let a=document.createElement("a")
//       a.href=news.webUrl;
//       a.textContent=news.webTitle;
//       document.body.append(a)
//          })
//  })


   