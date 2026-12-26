(function(){
  "use strict";
  var d=document, key="nkd-privacy-choice-v1";
  // Privacy notice only: no analytics or advertising cookies are activated by this script.
  var choice=null;
  try{choice=localStorage.getItem(key)}catch(e){}
  if(choice)return;
  var panel=d.createElement("aside");
  panel.className="nkd-privacy-notice";
  panel.setAttribute("role","region");
  panel.setAttribute("aria-label","Privacy and cookie information");
  panel.innerHTML='<h2>Privacy &amp; cookie choices</h2><p>NKD uses essential browser storage to remember your display preference and this notice choice. Analytics and advertising cookies are not currently activated by this notice. Read our <a href="/privacy.html">Privacy Policy</a> for details.</p><div class="nkd-privacy-actions"><button type="button" data-choice="essential">Continue with essentials</button><button type="button" class="secondary" data-choice="hide">Close notice</button></div>';
  d.body.appendChild(panel);
  panel.addEventListener("click",function(e){
    var b=e.target.closest("button[data-choice]");if(!b)return;
    try{localStorage.setItem(key,b.dataset.choice)}catch(err){}
    panel.remove();
  });
})();
