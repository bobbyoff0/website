import { useEffect } from 'react';

useEffect(() => {
  document.body.style.backgroundColor = "#000";
  const s = document.createElement('style');
  s.innerHTML = `body>*:not(.b){display:none!important}.b{position:fixed;top:0;left:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;z-index:999999;pointer-events:none}.t{font-size:80px;color:red;font-weight:bold;text-shadow:2px 2px 0 #000;text-align:center}`;
  document.head.appendChild(s);
  const d = document.createElement('div');
  d.className = 'b';
  d.innerHTML = '<div class="t">DEFACED BY BOBBY</div>';
  document.body.appendChild(d);
}, []);
