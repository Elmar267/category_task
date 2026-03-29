const categoryList = document.getElementById('categoryList')
const cardlist = document.getElementById('cardlist')
const srch = document.getElementById('srch')
let data = []

function getCategory() {
    fetch('https://69c5704e8a5b6e2dec2c7aff.mockapi.io/category')
        .then(res => res.json())
        .then(res => {
            res.map(item => (categoryList.innerHTML += ` <li onclick="DataFiltr('${item.name}')" class="bg-[#74d4ff] py-2 px-3 rounded-xl font-semibold text-[#101828] text-md">${item.name}</li>`))  
        })
}
fetch('https://69c5704e8a5b6e2dec2c7aff.mockapi.io/product')
    .then(res => res.json())
    .then(getData => {
        data = getData
        getRender(data)
    })
getCategory()

function getRender(data) {
    cardlist.innerHTML = data.map(item => 
        `<div id='${item.id}' class="w-60 h-80 bg-neutral-800 rounded-3xl text-neutral-300 p-4 flex flex-col items-start justify-center gap-3 hover:bg-gray-900 hover:shadow-2xl hover:shadow-sky-400 transition-shadow">
                    <div class="w-52 h-40 bg-sky-300 rounded-2xl">
                        <img class="w-full h-full" src="${item.image}" alt="">
                    </div>
                    <div class="">
                        <p class="font-extrabold">${item.title}</p>
                        <p class="">${item.price} $</p>
                    </div>
                    <button class="bg-sky-700 font-extrabold p-2 px-6 rounded-xl hover:bg-sky-500 transition-colors">See more</button>
                </div>`
    ).join('')
}

function DataFiltr(name) {
    const result = (name === 'all') ? data : data.filter(item => item.category === name)
    getRender(result)
    console.log(result);
}

srch.addEventListener('input', (e) => {
    searchData(e.target.value)
})
function searchData(srch){
    const key = srch.toLowerCase()
    const search = data.filter(item => item.title.toLowerCase().includes(key))
    getRender(search)
}