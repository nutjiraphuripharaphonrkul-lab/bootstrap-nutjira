
(function(){
  const input=document.getElementById('placeFilter');
  const cards=[...document.querySelectorAll('.destination-card')];
  const count=document.getElementById('resultCount');
  const empty=document.getElementById('noResults');
  const map=document.getElementById('placeMap');
  function filterPlaces(value){
    const q=(value||'').trim().toLocaleLowerCase('th');
    let shown=0;
    cards.forEach(card=>{
      const text=(card.innerText+' '+(card.dataset.search||'')).toLocaleLowerCase('th');
      const match=!q||text.includes(q);
      card.classList.toggle('d-none',!match);
      if(match)shown++;
    });
    if(count)count.textContent='พบ '+shown+' สถานที่';
    if(empty)empty.classList.toggle('d-none',shown!==0);
  }
  if(input){input.addEventListener('input',()=>filterPlaces(input.value));}
  document.querySelectorAll('[data-map]').forEach(button=>{
    button.addEventListener('click',()=>{
      const place=button.getAttribute('data-map');
      if(map)map.src='https://www.google.com/maps?q='+encodeURIComponent(place)+'&output=embed';
      document.querySelectorAll('[data-map]').forEach(b=>b.classList.remove('active'));
      button.classList.add('active');
    });
  });
  const params=new URLSearchParams(location.search);
  const q=params.get('q');
  const globalInput=document.getElementById('sitePlaceSearch');
  if(q){
    if(input){input.value=q;filterPlaces(q);}
    if(globalInput)globalInput.value=q;
  }else if(cards.length){filterPlaces('');}
})();
