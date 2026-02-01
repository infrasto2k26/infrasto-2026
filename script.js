/* PARTICLES */
for(let i=0;i<40;i++){
  let p=document.createElement('div');
  p.className="particle";
  p.style.left=Math.random()*100+"vw";
  p.style.animationDuration=4+Math.random()*5+"s";
  document.body.appendChild(p);
}

/* MODAL */
function openModal(title, rules, link){
  document.getElementById("modal").style.display="flex";
  document.getElementById("mTitle").innerText=title;
  document.getElementById("mRules").innerText=rules;
  document.getElementById("mLink").href=link;
}

function closeModal(){
  document.getElementById("modal").style.display="none";
}
