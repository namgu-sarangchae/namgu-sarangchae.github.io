(function(){
  var C=window.CENTER,F=window.FEES,$=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  all('[data-f]').forEach(function(e){e.textContent=C[e.dataset.f]||''});
  all('[data-need]').forEach(function(e){e.hidden=!C[e.dataset.need]});
  all('[data-without]').forEach(function(e){e.hidden=!!C[e.dataset.without]});
  all('[data-tel]').forEach(function(e){if(C.전화)e.href='tel:'+C.전화.replace(/[^0-9+]/g,'')});
  if(C.전화)document.body.classList.add('has-bar');
  all('[data-year]').forEach(function(e){e.textContent=F.연도});

  var b=$('.big');
  function size(on){document.documentElement.classList.toggle('bigger',on);b.setAttribute('aria-pressed',on);b.textContent=on?'원래대로':'글자 크게'}
  b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';size(on);try{localStorage.setItem('big',on?'1':'')}catch(e){}};
  size(document.documentElement.classList.contains('bigger'));

  if($('#calc')){
    F.등급.forEach(function(g,i){var l=document.createElement('label'),n=document.createElement('input'),s=document.createElement('span');n.type='radio';n.name='g';n.value=i;n.checked=i===2;s.textContent=g.이름;l.append(n,s);$('#grades').append(l)});
    var calc=function(){
      var f=$('#calc').elements,g=F.등급[+f.g.value],w=+f.d.value,r=+f.r.value;
      var max=Math.floor(g.월한도/g.하루),days=Math.min(w*4,max),won=Math.round(g.하루*days*r/100/100)*100;
      $('#r-who').textContent=g.이름+', 한 달 '+days+'일 이용';
      $('#r-won').textContent=won?'약 '+won.toLocaleString('ko-KR')+'원':'0원';
      $('#r-note').textContent=(r?'어르신이 내시는 이용료입니다.':'이용료는 내지 않으셔도 됩니다.')+(w*4>max?' '+g.이름+'은 보험 한도가 있어 한 달 '+max+'일까지로 계산했습니다.':'');
    };
    $('#calc').addEventListener('change',calc);calc();
  }
  if($('#gmap')){
    var A=C.주소.split(',')[0],q=C.위도+','+C.경도;
    $('#gmap').src='https://maps.google.com/maps?q='+q+'&z=17&hl=ko&output=embed';
    $('#kway').href='https://map.kakao.com/link/to/'+encodeURIComponent(C.이름)+','+q;
    $('#nmap').href='https://map.naver.com/p/search/'+encodeURIComponent(A);
    $('#copy').onclick=function(){var t=this;navigator.clipboard.writeText(C.주소).then(function(){t.textContent='복사했습니다'},function(){t.textContent='복사하지 못했습니다'});setTimeout(function(){t.textContent='주소 복사'},2500)};
  }
  if($('#ask'))$('#ask').addEventListener('submit',function(e){
    e.preventDefault();
    var t='['+C.이름+' 상담]\n성함: '+$('#a-name').value+'\n연락처: '+$('#a-tel').value+'\n문의: '+$('#a-msg').value,say=$('#say'),n=C.문자받을휴대폰,to=n.replace(/[^0-9+]/g,''),ua=navigator.userAgent;
    if(/Android|iPhone|iPad/i.test(ua)){location.href='sms:'+to+(/iPhone|iPad/i.test(ua)?'&':'?')+'body='+encodeURIComponent(t);return}
    navigator.clipboard.writeText(t).then(function(){say.textContent='내용을 복사했습니다. 휴대폰에서 '+n+'로 붙여 넣어 보내 주세요.'},function(){say.textContent='컴퓨터에서는 문자를 보낼 수 없습니다. '+n+'로 연락해 주세요.'});
  });
})();
