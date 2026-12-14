const inpForm1 = document.forms.inpForm1
// const inpForm2 = document.forms.inpForm2
let spisok = []
const searchInput = document.getElementById("search")
const btn = document.getElementById("searchBtn")

let newid = 5
let edit_id 

    edit_id = null
    spisok = [{
        id: 1,
        name: "Игорь",
        age: "22",
    },
    {
        id: 2,
        name: "Дима",
        age: "18",
    },
    {
        id: 3,
        name: "Руслан",
        age: "25",
    },
    {
        id: 4,
        name: "Хасан",
        age: "20",
    },]


    
inpForm1.addEventListener("submit", (e) => {
    e.preventDefault()

    // if(edit_id){
    //     let result = spisok.find((elem) => {
    //         return  edit_id == elem.id
    //     })

    //     result.name = inpForm1.name.value
    //     result.age = inpForm1.age.value
    //     inpForm1.reset()
    //     console.log(spisok);
    // }else{
        let user = {
            id: newid,
            name: inpForm1.name.value,
            age: inpForm1.age.value,
        }

    
        spisok.push(user)
        newid++
        console.log(spisok)
        creat(user)
    })
// })

// inpForm2.addEventListener("submit", (e) => {
//     e.preventDefault()

//     let result = spisok.find((elem) => {
//         return  edit_id == elem.id
//     })

//     result.name = inpForm2.name.value
//     result.age = inpForm2.age.value
//     inpForm2.reset()
//     console.log(spisok);
    
//     edit_id = null
// })

function searching() {
    let result = spisok.find((elem) => {
        return  searchInput.value == elem.id
    })
    //if (result >=0) {
        //spisok.splice(result, 1)
       // console.log(spisok);
        
    //}else{
        //alert("Пользователь не найден")
    //}
    inpForm1.name.value = result.name
    inpForm1.age.value = result.age
    edit_id = result.id
    
    
}

btn.addEventListener("click", searching)

function creat(user) {
    const outPlace = document.getElementById("outPlace")
    const outCard = document.createElement("div")
    outCard.classList.add("card")

    const divname = document.createElement("div")
    divname.textContent = user.name
    const divage = document.createElement("div")
    divage.textContent = user.age

    const divheader = document.createElement("div")
    divheader.classList.add("card_top")
    divheader.appendChild(divname)
    divheader.appendChild(divage)

    const btndiv = document.createElement("button")
    btndiv.textContent = "Удалить"
    function deluser () {
            let result1 = spisok.find((elem) => {
                return  searchInput.value == elem.id
        })
            spisok.splice(result1, 1)
            btndiv.removeEventListener ("click", deluser)
            outCard.remove()
    }
    btndiv.addEventListener("click", deluser)

    outCard.appendChild(divheader)
    outCard.appendChild(btndiv)

    outPlace.appendChild(outCard)
}









// const newdiv = document.createElement("div")
// const newdiv1 = document.createElement("button")
// const newdiv2= document.createElement("input")

// const newselect = document.createElement("select")
// const newoption1 = document.createElement("option")
// const newoption2 = document.createElement("option")

// newoption1.textContent = "По ID"
// newoption1.value = "id"
// newoption2.textContent = "По имени"
// newoption2.value = "name"

// newselect.addEventListener("change", () => {
//     console.log(newselect.value);
// })

// newselect.appendChild(newoption1)
// newselect.appendChild(newoption2)
// outPlace.appendChild(newselect)

// newdiv1.textContent = "Найти"
// newdiv2.type = "number"
// newdiv1.addEventListener("click", () => {
//     const newoption = document.createElement("option")
//     newoption.textContent = newdiv2.value
//     newoption.value = newdiv2.value
//     newselect.appendChild(newoption)
// })
    

// newdiv.appendChild(newdiv1)
// newdiv.appendChild(newdiv2)
// outPlace.appendChild(newdiv)