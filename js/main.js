const btnloader=()=>{

  fetch("https://openapi.programming-hero.com/api/levels/all")
  .then(res=>res.json())
  .then(data=>{
    eachbtn(data.data)
  }
  )
}

let  ad_remove_active=()=>{
let Classremove=document.querySelectorAll(".removeClass")


Classremove.forEach(everybtn=>everybtn.classList.remove("actv"))

}
const itemLoader=(id)=>{
fetch(`https://openapi.programming-hero.com/api/level/${id}`)
.then(res=>res.json())
.then(data=>{
  
  ad_remove_active()

let activebtn=document.getElementById(`eachbutton-${id}`)
activebtn.classList.add("actv")
 
  display(data.data)
})
}

let display=(items)=>{
let itemContainer=document.getElementById("item-container")
itemContainer.innerHTML=""


if(items.length==0){
  itemContainer.innerHTML=`<div class="mx-auto col-span-3 mt-10 text-center">
        <h1 class="text-xl font-bold">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h1> 
        <p class="mt-4 text-lg font-medium text-green-600">নেক্সট Lesson এ যান</p>
  </div>`
  
}
items.forEach(item=>{
let div2=document.createElement("div")
div2.innerHTML=`    <div class="bg-white text-center  p-5 rounded-lg space-y-3">
        <h1 class="mt-3 font-bold text-xl ">${item.word}</h1>
         <p>meaning/pronunciation</p>
        <p>${item.meaning} /${item.pronunciation}</p>
       
    </div>`
itemContainer.append(div2)
})


}

const eachbtn=(elements)=>{
  let btnContainer=document.getElementById("btn-container")
  btnContainer.innerHTML=""


  elements.forEach(element=>{
    let div=document.createElement("div")
    div.innerHTML=`<button id="eachbutton-${element.level_no}" onclick="itemLoader(${element.level_no})" class="btn btn-primary btn-outline removeClass">
     Lesson-${element.level_no}
     </button>`


    btnContainer.append(div)

  })

}
btnloader()



// id
// : 
// 72
// level
// : 
// 1
// meaning
// : 
// "বড়"
// pronunciation
// : 
// "বিগ"
// word
// : 
// "Big"