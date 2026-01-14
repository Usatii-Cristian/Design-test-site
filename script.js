let divIntrebari=document.querySelector(".div-toate-intrebari")
const intrebari=[
    {
        id:1,
        intrebare:"Cum pot sa incep?",
        raspuns:"Simplu! Înscrie-te gratuit și vei avea acces imediat la platformă. Nu este nevoie de card de credit pentru planul Starter."
    },
    {
        id:2,
        intrebare:"Pot să-mi schimb planul oricând?",
        raspuns:"Da, absolut! Poți să-ți升级 sau să-ți downgrade planul în orice moment din setări. Diferența se va reflecta în următoarea factură."
    },
    {
        id:3,
        intrebare:"Ce metode de plată acceptați?",
        raspuns:"Acceptăm toate cardurile majore (Visa, Mastercard, Amex) și plăți prin PayPal. Pentru Enterprise oferim și facturare anuală."
    },
    {
        id:4,
        intrebare:"Există o garanție de returnare a banilor?",
        raspuns:"Da! Oferim o garanție de 30 de zile. Dacă nu ești mulțumit, îți returnăm banii fără întrebări."
    },
    {
        id:5,
        intrebare:"Datele mele sunt în siguranță?",
        raspuns:"Absolut! Folosim criptare de nivel enterprise, backup-uri zilnice și certificare SOC 2. Datele tale sunt în siguranță maximă."
    }
]
//<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M480-528 296-344l-56-56 240-240 240 240-56 56-184-184Z"/></svg>
intrebari.map(obiect=>{
    let intrebare=document.createElement("div")
    intrebare.className="div-arajare-a-cincea-pagina-intrebari"
    intrebare.innerHTML=`
    <div onclick="raspunde(${obiect.id})" class="int">
        <p class="p-text-a-cincea-pagina-bold">${obiect.intrebare}</p>
        <svg class="svg-sageata" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
    </div>
    <p class="ascuns" id="raspuns-${obiect.id}" >${obiect.raspuns}</p>`
    divIntrebari.appendChild(intrebare)
})
function raspunde(id){
    const raspuns=document.getElementById(`raspuns-${id}`)
    const item=raspuns.parentElement
    document.querySelectorAll(".div-arajare-a-cincea-pagina-intrebari").forEach(intrebare=>{
        if(intrebare!=item){
            intrebare.classList.remove("active")
        }
        
    })
    item.classList.toggle("active")
}