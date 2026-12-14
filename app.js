(function(){
"use strict";
var $=function(s){return document.querySelector(s)};
var COLS=["profiles","posts","trends","follows","notifs","replies","communities","community_members"];

/* ---------- utilidades ---------- */
function h(tag,props){
  var e=document.createElement(tag);
  if(props) for(var k in props){
    var v=props[k];
    if(k==="class") e.className=v;
    else if(k==="on"){for(var ev in v) e.addEventListener(ev,v[ev]);}
    else if(k==="text") e.textContent=v;
    else if(v===true) e.setAttribute(k,"");
    else if(v!==false&&v!=null) e.setAttribute(k,v);
  }
  for(var i=2;i<arguments.length;i++){
    var kids=[].concat(arguments[i]);
    for(var j=0;j<kids.length;j++){var c=kids[j]; if(c==null||c===false) continue; e.append(c.nodeType?c:document.createTextNode(c));}
  }
  return e;
}
var ICONS={
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.8"/><path d="M17 14.2c2.7 0 4.5 1.8 4.5 5"/>',
  hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
  star:'<path d="M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.6l6.3-.7z"/>',
  bell:'<path d="M6 9a6 6 0 0112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 004 0"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  reply:'<path d="M9 7L4 12l5 5"/><path d="M4 12h9a7 7 0 017 7"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  community:'<circle cx="12" cy="7" r="3"/><circle cx="5.5" cy="10" r="2.3"/><circle cx="18.5" cy="10" r="2.3"/><path d="M7 20c0-3 2.2-5 5-5s5 2 5 5z"/><path d="M1.5 18c0-2.2 1.6-3.6 3.6-3.6M22.5 18c0-2.2-1.6-3.6-3.6-3.6"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-
