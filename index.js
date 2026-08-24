const names=["akbar","ahmed","hussain"]
const divref=document.querySelector("#name")
names.map((nm)=>{
divref.innerHTML=divref.innerHTML +
`
<b>${nm}</b>
`;

})
const products=[
    {
        id:1,
        productname:samsungs21_ultra,
        amount:$1800,
        description:"good",

    },
     {
        id:2,
        productname:iphone11,
        amount:$1900,
        description:"verygood",

    },
     {
        id:3,
        productname:iphone17,
        amount:$2000,
        description:"excellent",

    }
]
const productdivref=document.querySelector("#product")
products.map((pr.productname)=>{
products.innerHTML=products.innerHTML +
`
<h1>${}</h1>
`
})