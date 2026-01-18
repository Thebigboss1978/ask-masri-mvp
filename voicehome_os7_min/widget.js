/* OS7 Widget Injector (iframe overlay) */
(function(){
  var script = document.currentScript;
  var voicehome = (script && script.getAttribute('data-voicehome')) || '';
  var packUrl = (script && script.getAttribute('data-pack')) || '';
  var label = (script && script.getAttribute('data-label')) || '🎙️';

  if (!voicehome) {
    console.warn('[OS7] Missing data-voicehome URL');
    return;
  }

  function el(tag, props){
    var n = document.createElement(tag);
    if (props) Object.keys(props).forEach(function(k){ n[k] = props[k]; });
    return n;
  }

  var btn = el('button');
  btn.type = 'button';
  btn.innerText = label;
  btn.setAttribute('aria-label','Open Voice OS7');
  btn.style.cssText = [
    'position:fixed',
    'right:18px',
    'bottom:18px',
    'width:56px',
    'height:56px',
    'border-radius:999px',
    'border:1px solid rgba(226,183,20,0.55)',
    'background:rgba(0,0,0,0.75)',
    'color:#e2b714',
    'font-size:20px',
    'z-index:2147483647',
    'cursor:pointer',
    'backdrop-filter: blur(6px)',
    'box-shadow: 0 0 22px rgba(226,183,20,0.18)'
  ].join(';');

  var overlay = null;

  function open(){
    if (overlay) return;

    overlay = el('div');
    overlay.style.cssText = [
      'position:fixed','inset:0','z-index:2147483646',
      'background:rgba(0,0,0,0.55)','backdrop-filter: blur(6px)'
    ].join(';');

    var card = el('div');
    card.style.cssText = [
      'position:absolute','right:18px','bottom:86px',
      'width:min(420px, calc(100vw - 36px))',
      'height:min(640px, calc(100vh - 120px))',
      'border-radius:18px',
      'overflow:hidden',
      'border:1px solid rgba(226,183,20,0.35)',
      'box-shadow: 0 16px 60px rgba(0,0,0,0.65)'
    ].join(';');

    var close = el('button');
    close.type='button';
    close.innerText='×';
    close.setAttribute('aria-label','Close Voice OS7');
    close.style.cssText = [
      'position:absolute','top:10px','right:10px',
      'width:34px','height:34px','border-radius:10px',
      'border:1px solid rgba(255,255,255,0.15)',
      'background:rgba(0,0,0,0.55)','color:#fff',
      'font-size:20px','line-height:28px','cursor:pointer',
      'z-index:3'
    ].join(';');

    var qs = new URLSearchParams();
    qs.set('client', location.host);
    qs.set('from', location.href);
    if (packUrl) qs.set('packUrl', packUrl);

    var iframe = el('iframe');
    iframe.allow = 'microphone; autoplay';
    iframe.referrerPolicy = 'no-referrer';
    iframe.style.cssText = 'width:100%;height:100%;border:0;background:#000;';
    iframe.src = voicehome + (voicehome.indexOf('?')>=0 ? '&' : '?') + qs.toString();

    function shutdown(){
      if (!overlay) return;
      overlay.remove();
      overlay = null;
    }

    close.addEventListener('click', shutdown);
    overlay.addEventListener('click', function(e){ if (e.target === overlay) shutdown(); });

    card.appendChild(close);
    card.appendChild(iframe);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
  }

  btn.addEventListener('click', open);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && overlay) overlay.remove(); overlay=null; });

  document.body.appendChild(btn);
})();
