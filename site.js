const $=s=>document.querySelector(s), dialog=$('dialog'), tabs=$('#tabs')
const data=[
['Visão geral','O dia de hoje na Compartir'],
['Agenda','Quem vai buscar os miúdos?','Consulta os horários de todos antes de marcares a próxima consulta. As cores de cada perfil ajudam a distinguir os compromissos.','M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2'],
['Compras','Já compraste o pão?','Acrescenta o que falta assim que abres o frigorífico. Quem estiver no supermercado pode consultar a lista e marcar o que já está no cesto.','M3 4h2l3 12h11l2-9H6M10 20h.1M18 20h.1'],
['Refeições','O que há para jantar?','Planeiem os almoços e jantares da semana em conjunto. Antes de ires às compras, consulta a ementa para saberes o que precisas de trazer.','M4 3v6q4 5 8 0V3M8 3v18M20 21V3q-5 3-4 11h4'],
['Despesas','Quanto gastámos este mês?','Regista as despesas da casa e compara os gastos com o orçamento mensal.','M3 6h16v14H3zM3 6l13-3v3M21 11h-7v5h7z'],
['Saúde','As medições por ordem de data.','Regista a glicémia e a tensão arterial para consultares o histórico. Os registos do espaço podem ser vistos pelos outros membros. A aplicação não substitui o acompanhamento médico.','M2 12h5l3-7 4 14 3-7h5'],
['Tarefas','De quem é a vez?','Distribuam as tarefas da casa, marquem o que já está feito e deixem lembretes no mural de notas.','M20 12v8H4V4h11M8 11l4 4 9-10']
]
let active=1,slide=0,clock
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function show(i){
 active=i
 ;[...tabs.children].forEach((el,k)=>el.setAttribute('aria-pressed',k===i-1))
 $('#scene').src=i+'.webp'
 $('#scene').alt='Exemplo de utilização da Compartir · '+data[i][0]
 $('#title').textContent=data[i][1]
 $('#desc').textContent=data[i][2]
 if(!reduced) $('.feature').animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320})
}
data.slice(1).forEach(([name,,,path],k)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+name
 b.onclick=()=>show(k+1);tabs.append(b)
})
show(1)
function display(i){
 slide=i;$('#big').src=i+'.webp';$('#big').alt=data[i][1];$('#caption').textContent=data[i][0]
}
function auto(run){
 clearInterval(clock)
 clock=run?setInterval(()=>display((slide+1)%7),4300):null
 $('#play').textContent=run?'Pausar':'Reproduzir'
}
function openSlide(i,run){display(i);dialog.showModal();auto(run)}
$('#demo').onclick=()=>openSlide(0,!reduced)
$('#zoom').onclick=()=>openSlide(active,false)
$('#close').onclick=()=>dialog.close()
$('#play').onclick=()=>auto(!clock)
dialog.onclose=()=>auto(false)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function move(step){
 if(dialog.open){auto(false);display((slide+step+7)%7)}
 else show((active-1+step+6)%6+1)
}
document.querySelectorAll('.prev,.next').forEach(el=>el.onclick=()=>move(el.classList.contains('next')?1:-1))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false)
 if((dialog.open||$('#funcoes').contains(e.target))&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1);if(tabs.contains(e.target))tabs.children[active-1].focus()}
})
for(const el of [$('#scene'),$('#big')]){
 let x,y
 el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 el.ontouchend=e=>{const t=e.changedTouches[0],d=x-t.clientX;if(Math.abs(d)>55&&Math.abs(t.clientY-y)<45){e.preventDefault();move(Math.sign(d))}}
}
function menu(on){$('#menu').classList.toggle('open',on);$('#toggle').setAttribute('aria-expanded',on)}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'))
$('#menu').onclick=()=>menu(false)
