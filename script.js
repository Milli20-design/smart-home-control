function toggle(room){
  const statusEl=document.getElementById(`${room}-status`);
  const isOff= statusEl.innerText==="OFF";
statusEl.innerText=isOff?"ON":"OFF";
  statusEl.className=isOff?"on":"off";
  const log= document.getElementById('log-output');
  log.innerText=`[LOG]${room}set to ${statusEl.innerText}\n`+ log.innerText;
}