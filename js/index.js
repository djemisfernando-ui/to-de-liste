let nome = document.getElementById("nome")
 let lista= document.getElementsByClassName("lss")[0]
 let caxa = document.getElementsByClassName("ctn2")[0]

  let lista1= [...document.querySelectorAll("#lss")]
 function salvar(){

       if( nome.value !== ""){
          let valor_dalista =`   
     <div class="ls" ondblclick="cor(this)" >
   <div class="ctn1"  ondblclick="Riscar(this)">
   <div class="caxa" onclick="marcar(this)">
   </div> 
    <li>${nome.value}</li>
   </div> 
    <div class="ctn2" style="display: none;" style="align-items: center;" style="text-decoration: none;" ondblclick="mostrarbtn(this)">
   <button class="btn2" onclick="eliminar(this)">eliminar</button>
    </div>
    </div>
 
`
    lista.innerHTML+= valor_dalista
    }

 
    nome.value=""

   
 }
 
 lista1.forEach((el)=>{
   el.addEventListener("click",(el)=>{
   let co = el.target.closest(".ls")
   
   if(co){
 co.classList.toggle("s")
   } 
  
 })
 })
 function marcar(evento){
  
  let marcado =evento.classList.contains("cor")
  let listadados= document.querySelectorAll(".caxa")
  listadados.forEach((dados)=>{
    dados.classList.remove("cor")
  })
  if(!marcado){
    evento.classList.add("cor")
    
    
  }
 }
 function Riscar(riscar){
      let risco = riscar.classList.contains("rs")
      let listarisco =document.querySelectorAll(".ls")
        
      listarisco.forEach((rse)=>{
        rse.classList.remove("rs")
      })

      if(!risco){
        riscar.classList.add("rs")
    
      
      }
     
     

 }

 function cor(cor){
    
  let core = cor.classList.contains("cor")
  let botao =cor.closest(".ls").querySelector(".ctn2")

  if(core==false){
    
    cor.classList.add("cor")
      botao.style.display="flex"
  }else{
cor.classList.remove("cor")
      botao.style.display="none"

  }

 }
 function eliminar(eliminar){ 
let el= eliminar.closest(".ls")
el.remove()

 }