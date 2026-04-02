let vaqt = document.getElementById('vaqt')


// let date = new Date()

// let today = date.getDate()

// let month = date.getMonth() + 1

// let year = date.getFullYear()

// let hours = date.getHours()

// let minut = date.getMinutes()

// let second = date.getSeconds()

// vaqt.innerHTML = ` <h1>${today}.0${month}.${year}</h1>  

//                    <h1>0${hours}:${minut}:${second}</h1>  `

function dildora(){

let date = new Date()

let today = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()

let month = date.getMonth() + 1

let year = date.getFullYear()

let hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()

let minut = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()

let second = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()

vaqt.innerHTML = ` <h1>${today}.0${month}.${year}</h1>  

                   <h1>${hours}:${minut}:${second}</h1>  `

}
setInterval(()=>{

dildora()
}, 1000  )


// let internet = false

// internet ? console.log('internet bor') : console.log('internet yo`q');




let son = 1
let hello = setInterval(()=>{
son++
console.log(son);

}, 1000  )   //////////////////////

setTimeout(()=>{
    clearInterval(hello)
}, 5000)
////////////// clearInterval ---- vaqt yurishini to`xtatadi  ///////////////

