(function(){document.querySelectorAll('svg.stars').forEach(function(s){var w=+s.getAttribute('width'),h=+s.getAttribute('height'),n=+s.dataset.n,seed=7;
function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
var out='';for(var i=0;i<n;i++){var x=r()*w,y=r()*h,z=r();out+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(z*z*1.8+.4).toFixed(2)+'" fill="#fff" opacity="'+(.15+z*.6).toFixed(2)+'"/>'}s.innerHTML=out})})();
