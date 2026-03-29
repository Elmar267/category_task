const categoryList = document.getElementById('categoryList')
const cardlist = document.getElementById('cardlist')
const cards = document.getElementById('cards')
const modal = document.getElementById('modal')
const srch = document.getElementById('srch')
let data = []
let sebet = []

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
                    <button onclick="addbasket(${item.id})" class="bg-sky-700 font-extrabold p-2 px-6 rounded-xl hover:bg-sky-500 transition-colors">BUY</button>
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

function opencart() {
    const modal = document.getElementById('modal')
    modal.style.display === 'none' ? modal.style.display = 'block' : modal.style.display = 'none'
}
function addbasket(id) {
    let mehsul = sebet.find(item => item.id == id)
    if (!mehsul) sebet.push({ id: id, count: 1 })
    else mehsul.count += 1
    showBasket()
}
function showBasket() {
    cards.innerHTML = ''
    cards.innerHTML = sebet.map(item => {
        const product = data.find(elm => elm.id == item.id)
        return `
        
        <div class="bg-white divide-y divide-gray-300 px-4">
                <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4">
                    <div class="col-span-2 flex items-center gap-6">
                        <div class="w-20 h-20 shrink-0">
                            <img src='${product.image}'
                                class="w-full h-full object-contain" />
                        </div>
                        <div>
                            <h3 class="text-[15px] font-semibold text-slate-900">${product.title}</h3>
                            <h6 class="text-sm text-slate-500 mt-1">${product.category}</h6>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <button onclick="dell(${item.id})" type="button" class="flex items-center justify-center w-5 h-5 bg-gray-200 outline-none rounded-sm cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-2 fill-black"
                                viewBox="0 0 124 124">
                                <path d="M112 50H12C5.4 50 0 55.4 0 62s5.4 12 12 12h100c6.6 0 12-5.4 12-12s-5.4-12-12-12z"
                                    data-original="#000000"></path>
                            </svg>
                        </button>
                        <span class="font-semibold text-[15px] leading-[18px]">${item.count}</span>
                        <button onclick="add(${item.id})" type="button" class="flex items-center justify-center w-5 h-5 bg-gray-200 outline-none rounded-sm cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-2 fill-black" viewBox="0 0 42 42">
                                <path d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"
                                    data-original="#000000"></path>
                            </svg>
                        </button>
                    </div>
                    <div class="flex items-center">
                        <h4 class="text-[15px] font-semibold text-slate-900">${(product.price * item.count)}</h4>
                        <svg onclick="dellitem(${item.id})" xmlns="http://www.w3.org/2000/svg"
                            class="w-3 cursor-pointer shrink-0 fill-red-500 ml-auto"
                            viewBox="0 0 320.591 320.591">
                            <path
                                d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"
                                data-original="#000000"></path>
                            <path
                                d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"
                                data-original="#000000"></path>
                        </svg>
                    </div>
                </div>
            </div>

        `
    }).join('')
}
function closeModal() {
    const modal = document.getElementById('modal')
    modal.style.display = 'none'
}
function add(id){
    let prdt = sebet.find(item => item.id === id)
    prdt.count++

    showBasket()
}
function dell(id){
    let prdt = sebet.find(item => item.id === id)
    if(prdt.count > 1) prdt.count --
    else sebet = sebet.filter(item => item.id !== id)
    
    if(sebet.length === 0) closeModal()

    showBasket()
}
function dellitem(id) {
    sebet = sebet.filter(item => item.id !== id)
    showBasket()
}