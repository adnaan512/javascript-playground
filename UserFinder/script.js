const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world | not for everyone",
  },
  {
    name: "kiara mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy coffee > everything +",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn | filter free soul",
  },
  {
    name: "diya bansal",
    pic: "https://i.pinimg.com/736x/74/b0/67/74b067e6c5ece09d99f68c42c5f6754e.jpg",
    bio: "a little chaos, a lot of art | just vibes",
  },
  {
    name: "tanay rawat",
    pic: "https://i.pinimg.com/736x/9b/78/b9/9b78b95425278ee37e88869b8c5fb2c6.jpg",
    bio: "don't text, just vibe | soft heart, sharp mind",
  },
  {
    name: "mohit chhabra",
    pic: "https://i.pinimg.com/736x/22/8b/cf/228bcf5a0800f813cd1744d4ccbf01ea.jpg",
    bio: "aesthetic overload | living in lowercase",
  },
];
const cardcontainer=document.querySelector(".flex")
const search=document.querySelector(".search")
search.addEventListener("input",function(e){
       console.log(search.value)
      let newUsers= users.filter(function(user){
        return user.name.startsWith(search.value)
      })
      if(newUsers.length===0){
        cardcontainer.innerHTML=`<div style="
        width: 100%; 
        text-align: center; 
        color: white; 
        font-size: 24px; 
        padding: 50px; 
        display: flex; 
        justify-content: center; 
        align-items: center;
        min-height: 200px;
      ">
        No user found
      </div>`
        
      }
      else{
      showcards(newUsers)}
})
 
function createCard(user) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${user.pic}" class="bg-img" />
    <div class="blurred-layer"></div>
    <div class="content">
      <h3>${user.name}</h3>
      <p>${user.bio}</p>
    </div>
  `;

  return card;
}
function showcards(users){
    cardcontainer.innerHTML=""
users.forEach(function(user){
    const divs=createCard(user)
    cardcontainer.appendChild(divs)
})
}
showcards(users)