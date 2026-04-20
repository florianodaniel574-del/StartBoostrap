
document.getElementById("button-mobila").addEventListener("click", function(){

   var valor = document.getElementById("lista-mobile");

   if(valor.classList.contains("lista-mobile")){
    valor.classList.remove("lista-mobile");
      document.getElementById("bit").src="assets/img/close.png";
    
   }else{
       var valor = document.getElementById("lista-mobile");
    valor.classList.add("lista-mobile");
    document.getElementById("bit").src="assets/img/menu.png";
    
   }

})


// BIG CARDS


 document.getElementById("img1").addEventListener("click", function(){
   var over = document.getElementById("card-port-grande");
   over.classList.add("gameover");
})

document.getElementById("but-grande").addEventListener("click", function(){
   var value1 =document.getElementById("card-port-grande");
     value1.classList.remove("gameover");
})

document.getElementById("close-port").addEventListener("click", function(){
    var value1=document.getElementById("card-port-grande");
     value1.classList.remove("gameover");
})

// 2
 document.getElementById("img2").addEventListener("click", function(){
   var over = document.getElementById("card-port-grande2");
   over.classList.add("gameover");
})

document.getElementById("but-grande2").addEventListener("click", function(){
   var value1 =document.getElementById("card-port-grande2");
     value1.classList.remove("gameover");
})

document.getElementById("close-port2").addEventListener("click", function(){
    var value1=document.getElementById("card-port-grande2");
     value1.classList.remove("gameover");
})
// 3
 document.getElementById("img3").addEventListener("click", function(){
   var over = document.getElementById("card-port-grande3");
   over.classList.add("gameover");
})

document.getElementById("but-grande3").addEventListener("click", function(){
   var value1 =document.getElementById("card-port-grande3");
     value1.classList.remove("gameover");
})

document.getElementById("close-port3").addEventListener("click", function(){
    var value1=document.getElementById("card-port-grande3");
     value1.classList.remove("gameover");
})
// 4

 document.getElementById("img4").addEventListener("click", function(){
   var over = document.getElementById("card-port-grande4");
   over.classList.add("gameover");
})

document.getElementById("but-grande4").addEventListener("click", function(){
   var value1 =document.getElementById("card-port-grande4");
     value1.classList.remove("gameover");
})

document.getElementById("close-port4").addEventListener("click", function(){
    var value1=document.getElementById("card-port-grande4");
     value1.classList.remove("gameover");
})

// 5
 document.getElementById("img5").addEventListener("click", function(){
   var over = document.getElementById("card-port-grande5");
   over.classList.add("gameover");
})

document.getElementById("but-grande5").addEventListener("click", function(){
   var value1 =document.getElementById("card-port-grande5");
     value1.classList.remove("gameover");
})

document.getElementById("close-port5").addEventListener("click", function(){
    var value1=document.getElementById("card-port-grande5");
     value1.classList.remove("gameover");
})
// 6
 document.getElementById("img6").addEventListener("click", function(){
   var over = document.getElementById("card-port-grande6");
   over.classList.add("gameover");
})

document.getElementById("but-grande6").addEventListener("click", function(){
   var value1 =document.getElementById("card-port-grande6");
     value1.classList.remove("gameover");
})

document.getElementById("close-port6").addEventListener("click", function(){
    var value1=document.getElementById("card-port-grande6");
     value1.classList.remove("gameover");
})




// COR DOS LINKS

var links = document.querySelectorAll(".linke");

   for(var i =0; i<links.length;i++){
      links[i].addEventListener("click", function(){

         for(var j=0; j<links.length;j++){
            links[j].classList.remove("ativo");
         }
         this.classList.add("ativo");

            var valor = document.getElementById("lista-mobile");
    valor.classList.add("lista-mobile");
    document.getElementById("bit").src="assets/img/menu.png";
      })
   }

   const header = document.getElementById("header");
   
   window.addEventListener("scroll", function(){
      if(this.window.scrollY>30){
         header.classList.add("ativo");
      }else{
         header.classList.remove("ativo");
      }
   })



     // INPUTS
   
  var nome = document.getElementById("nome");
var email = document.getElementById("email");
var num = document.getElementById("num");
var text = document.getElementById("text");

var m1 = document.getElementById("mensagem1");
var m2 = document.getElementById("mensagem2");
var m3 = document.getElementById("mensagem3");
var m4 = document.getElementById("mensagem4");

var bt = document.getElementById("bt");

bt.disabled = true;

/* -------------------- VERIFICAR CAMPOS -------------------- */
//ola
function verificarNome() {
  if (nome.value.trim() === "") {
    nome.classList.add("pronto");
    m1.style.display = "block";
  } else {
    nome.classList.remove("pronto");
    m1.style.display = "none";
  }
  verificarBotao();
}

function verificarEmail() {
  if (email.value.trim() === "") {
    email.classList.add("pronto");
    m2.style.display = "block";
  } else {
    email.classList.remove("pronto");
    m2.style.display = "none";
  }
  verificarBotao();
}

function verificarNum() {
  if (num.value.trim() === "") {
    num.classList.add("pronto");
    m3.style.display = "block";
  } else {
    num.classList.remove("pronto");
    m3.style.display = "none";
  }
  verificarBotao();
}

function verificarText() {
  if (text.value.trim() === "") {
    text.classList.add("pronto");
    m4.style.display = "block";
  } else {
    text.classList.remove("pronto");
    m4.style.display = "none";
  }
  verificarBotao();
}

/* -------------------- BOTÃO -------------------- */

function verificarBotao() {
  if (
    nome.value.trim() !== "" &&
    email.value.trim() !== "" &&
    num.value.trim() !== "" &&
    text.value.trim() !== ""
  ) {
    bt.disabled = false;
    bt.style.background = "#ffc800";
  } else {
    bt.disabled = true;
    bt.style.background = "#ffc8005d";
  }
}

/* -------------------- EVENTOS -------------------- */

nome.addEventListener("blur", verificarNome);
email.addEventListener("blur", verificarEmail);
num.addEventListener("blur", verificarNum);
text.addEventListener("blur", verificarText);

nome.addEventListener("input", verificarBotao);
email.addEventListener("input", verificarBotao);
num.addEventListener("input", verificarBotao);
text.addEventListener("input", verificarBotao);
   
