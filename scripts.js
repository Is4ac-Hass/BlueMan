function boji(){
	let sveBoje = document.getElementsByName("boja");
	for (mojaBoja of sveBoje){
		if(mojaBoja.checked){			
			document.getElementById("prvi").style.color = mojaBoja.value;
		}	
	}
}
		
		
function promeniFont(){
	let sviFontovi = document.getElementsByName("font");
	for (mojFont of sviFontovi){
		if(mojFont.checked){
			document.getElementById("prvi").style.fontFamily = mojFont.value;
		}	
	}	
}
		
		
function promeniFont1(){
	document.getElementById("prvi").style.fontFamily = document.getElementById("font1").value;
}
		
function pisiDoba(){
	let svaDoba = document.getElementsByName("godDoba");
	let izabranaDoba="";
	for (mojeDoba of svaDoba){
		if(mojeDoba.checked){
			izabranaDoba+=mojeDoba.value + "-";
		}	
}			
document.getElementById("doba").innerHTML="Najvise volim: " + izabranaDoba + " Uneti kod je: " + document.getElementById("kod").value;			
}
		
function proveraKoda(){
	let znak=false;		
	if (document.getElementById("kod").value.length!=0)
		znak=true;
	return znak;
	}
		
function proveraRadioButton(){
let znak=false;
let sveBoje = document.getElementsByName("boja");
	for (mojaBoja of sveBoje){
		if(mojaBoja.checked){
			znak=true; break;
		}
	}
	return znak;
}
		

function proveraCheckBoxova(){
	let znak=false;
	let svaDoba=document.getElementsByName("godDoba");
	for (mojeDoba of svaDoba){
		if(mojeDoba.checked){
			znak=true; break;
		}
	}
	return znak;
}
		

function provera(){
	if (proveraRadioButton() && proveraCheckBoxova() && proveraKoda())
		{
		document.getElementById("ispis").style.color = "green";
		document.getElementById("ispis").innerHTML = "Sve je OK";
		}
		else{
			document.getElementById("ispis").style.color = "red";
			document.getElementById("ispis").innerHTML = "Obavezno izaberi boju, doba i unesi kod";
			}
}
		

function poljeUFokusu(){
	document.getElementById("kod").style.background="gray";
}

function resetuj(){
	document.getElementById("kod").style.background=document.body.style.background;
	let mojKod= document.getElementById("kod").value;
	let izraz=/[0-9]{3}\/[0-9]{2}\-[0-9]{4}/;
			
	if(mojKod.match(izraz)==null){
		document.getElementById("greskaKod").style.color = "red";
		document.getElementById("greskaKod").innerHTML = "Nije dobar format";
		document.getElementById("kod").focus();
	}
	else{
		document.getElementById("greskaKod").style.color = "green";	
		document.getElementById("greskaKod").innerHTML = "Dobar format";
	}
}
		