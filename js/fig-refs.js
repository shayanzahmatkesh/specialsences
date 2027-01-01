/* v7: clickable inline figure references (شکل N)/(Figure N) -> scroll to that figure's gallery */
(function(){
  var FA='۰۱۲۳۴۵۶۷۸۹';
  function toNum(s){var n='';for(var i=0;i<s.length;i++){var j=FA.indexOf(s[i]);n+=(j>=0?j:s[i]);}return parseInt(n,10);}
  var style=document.createElement('style');
  style.textContent='.fig-ref{color:var(--accent,#0B8793);font-weight:700;text-decoration:none;white-space:nowrap;cursor:pointer;border-bottom:1px dotted currentColor}.fig-ref:hover{text-decoration:underline}.figure-gallery-box.fig-flash{outline:3px solid var(--accent,#0B8793);outline-offset:3px;transition:outline-color .3s}';
  document.head.appendChild(style);
  var RE=/\((?:شکل [۰-۹]+|Figure \d+)\)/g;
  function wrap(root){
    if(!root||root.nodeType!==1)return;
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(node){
      if(!/\((?:شکل|Figure) /.test(node.nodeValue))return NodeFilter.FILTER_REJECT;
      var p=node.parentElement;
      if(!p||p.closest('a,script,style,.figure-gallery-box,.gallery-cap-text,button'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;}});
    var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(function(node){
      var text=node.nodeValue,frag=document.createDocumentFragment(),last=0,m;RE.lastIndex=0;
      while((m=RE.exec(text))){
        frag.appendChild(document.createTextNode(text.slice(last,m.index)));
        var a=document.createElement('a');a.className='fig-ref';a.href='#';
        a.textContent=m[0];a.dataset.fig=toNum(m[0].replace(/[^\d۰-۹]/g,''));
        a.title='مشاهدهٔ شکل / View figure';frag.appendChild(a);last=m.index+m[0].length;
      }
      if(last){frag.appendChild(document.createTextNode(text.slice(last)));node.parentNode.replaceChild(frag,node);}
    });
  }

  function wrapFa(root){
    root.querySelectorAll('span.paren-lock').forEach(function(sp){
      var digit=(sp.textContent||'').trim().replace(/\)$/,'');
      if(!/^[۰-۹]+$/.test(digit))return;
      var prev=sp.previousSibling,next=sp.nextSibling;
      if(!prev||prev.nodeType!==3)return;
      var pm=prev.nodeValue.match(/\(شکل $/); if(!pm)return;
      var hasClose=next&&next.nodeType===3&&next.nodeValue[0]===')';
      if(sp.closest('a,.figure-gallery-box'))return;
      var a=document.createElement('a');a.className='fig-ref';a.href='#';
      a.dataset.fig=toNum(digit);a.title='مشاهدهٔ شکل / View figure';
      prev.nodeValue=prev.nodeValue.slice(0,prev.nodeValue.length-pm[0].length);
      if(hasClose)next.nodeValue=next.nodeValue.slice(1);
      sp.parentNode.insertBefore(a,sp);
      a.appendChild(document.createTextNode('(شکل '));
      a.appendChild(sp);
      if(hasClose)a.appendChild(document.createTextNode(')'));
    });
  }
  function gotoFig(n){
    var boxes=document.querySelectorAll('.figure-gallery-box'),cum=0;
    for(var i=0;i<boxes.length;i++){
      var thumbs=boxes[i].querySelectorAll('.gallery-thumb');
      var count=thumbs.length||1;
      if(n>cum&&n<=cum+count){
        var idx=n-cum-1;
        if(thumbs[idx])thumbs[idx].click();
        boxes[i].scrollIntoView({behavior:'smooth',block:'center'});
        boxes[i].classList.add('fig-flash');
        setTimeout(function(b){return function(){b.classList.remove('fig-flash');};}(boxes[i]),2200);
        return true;
      }
      cum+=count;
    }
    return false;
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.fig-ref');
    if(a){e.preventDefault();gotoFig(parseInt(a.dataset.fig,10));}
  });
  var pending=false;
  function scan(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;wrap(document.body);wrapFa(document.body);});}
  new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
  if(document.readyState!=='loading')scan();else document.addEventListener('DOMContentLoaded',scan);
})();
