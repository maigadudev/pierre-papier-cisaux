 const conteneurchoixut= document.getElementById("conteneurchoixut");
 const contenerchoixordi= document.getElementById("contenerchoixordi");
 const resultatcontener=document.getElementById("resultat");

  const choixposibles= document.querySelectorAll("button");
let choixutilisateur;
let resultat;
choixposibles.forEach(choixposible=> choixposible.addEventListener("click",(e)=>{
    choixutilisateur= e.target.id;
    conteneurchoixut.innerHTML=`<img src="${choixutilisateur}.png">`
    genre_choix_ordi()
    verifier()
})

)
function genre_choix_ordi() {
    random = Math.floor(Math.random()*3)+1;
    if(random===1){
        choixordi= "pierre"
    }
      if(random===2){
        choixordi= "papier"
    }
      if(random===3){
        choixordi= "cisaux"
    }
     contenerchoixordi.innerHTML=`<img src="${choixordi}.png">`
}
function verifier(){
    if(choixordi==choixutilisateur)
    {
        resutat="Egalite";
    }
    if(choixutilisateur=="piere" && choixordi=="cisaux")
    {
        resutat="Gagner";
    }
    if(choixutilisateur=="cisaux" && choixordi=="pierre")
    {
        resutat="Perdut";
    }
    if(choixutilisateur=="piere" && choixordi=="papier")
    {
        resutat="Papier";
    }
    if(choixutilisateur=="cisaux" && choixordi=="papier")
    {
        resutat="Gagner";
    }
    if(choixutilisateur=="papier" && choixordi=="pierre")
    {
        resutat="Gagner";
    }
    if(choixutilisateur=="papier" && choixordi=="cisaux")
    {
        resutat="Perdu";
    }
    resultatcontener.innerHTML=resutat;
}