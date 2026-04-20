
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


   // INPUTS
   var botao = document.getElementById("bt").addEventListener("click", function(){
    
    
      var nome = document.getElementById("nome").value;
       var email = document.getElementById("email").value;
        var num = document.getElementById("num").value;
          var text = document.getElementById("text").value;
    
         var m1 = document.getElementById("mensagem1");
         var m2 = document.getElementById("mensagem2");
         var m3 = document.getElementById("mensagem3");
         var m4 = document.getElementById("mensagem4");




         var verdadeiro = true;

          if(nome==="" || nome===null){
            m1.classList.remove("men1");
              nome.style.borderColor="red";
            verdadeiro=false;
          }else{
          
            m1.style.display="none";
             nome.style.borderColor="";
           
          }


            if(email===""){

             men.style.display="block";
            m2.style.color="red";
           email.style.borderColor="red";
            verdadeiro=false;
          }else{
            m2.style.display="none";
             email.style.borderColor="";
          }


            if(num===""){
           m3.style.display="block";
            m3.style.color="red";
            num.style.borderColor="red";
            verdadeiro=false;
          }else{
            m3.style.display="none";
              num.style.borderColor="";
          
          }

            if(text===""){
           m4.style.display="block";
            m4.style.color="red";
           text.style.borderColor="red";
            verdadeiro=false;
          }else{
            m4.style.display="none";
             text.style.borderColor="";
          }

         //   botao.disabled = !verdadeiro;

          if(verdadeiro===true){
             var bt = document.getElementById("bt");
             bt.style.display="none";
              
          }else{
                var botao = document.getElementById("bt");
           
          }
       


         
   });
   

   const header = document.getElementById("header");
   
   window.addEventListener("scroll", function(){
      if(this.window.scrollY>30){
         header.classList.add("ativo");
      }else{
         header.classList.remove("ativo");
      }
   })

