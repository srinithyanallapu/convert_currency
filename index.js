// function amount(){
//     const amt=document.getElementById("amount").value
// }
// function from(){
//     const fromcountry=document.getElementById("from").value;
//     console.log(fromcountry);
    
// }
// function to(){
//     const tocountry=document.getElementById("to").value;
// }
// console.log(amount())
// from()
// to()
async function convert(){
    const amt=document.getElementById("amount").value
    const fromcountry=document.getElementById("from").value;
    const tocountry=document.getElementById("to").value;
    const url = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from=${fromcountry}&to=${tocountry}&amount=${amt}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'd29da10e32msh4ad34e3d89023a1p138cfcjsn94bbf1e1bd12',
		'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const res = await response.json();
    getresult(res.result,tocountry);
} catch (error) {
	console.error(error);
}
}
function getresult(result,tocountry){
    let examt=document.getElementById("result");
    examt.innerHTML=`Amount : ${result} ${tocountry}`;
}