(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var menu=$('.menu'),burger=$('.burger');
  burger.addEventListener('click',function(){burger.setAttribute('aria-expanded',menu.classList.toggle('open'))});
  document.addEventListener('click',function(e){all('.menu details[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});

  // Plant counter. Choices stay in this browser.
  var c=$('[data-counter]');
  if(c){
    var KEY='plants',boxes=all('input',c),saved=[];
    try{saved=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
    var draw=function(){
      var on=boxes.filter(function(b){return b.checked}).map(function(b){return b.value}),n=on.length;
      $('output',c).textContent=n;$('.track i',c).style.width=Math.min(100,n/30*100)+'%';
      $('[data-msg]',c).textContent=n===0?'Tick everything you ate this week.':n<10?'A good start. Beans, nuts and seeds are quick wins.':n<20?'Nice variety. Add one new vegetable to each dinner.':n<30?'So close. Only '+(30-n)+' to go.':'You did it: 30 plants or more this week!';
      try{localStorage.setItem(KEY,JSON.stringify(on))}catch(e){}
    };
    boxes.forEach(function(b){b.checked=saved.indexOf(b.value)>-1;b.addEventListener('change',draw)});
    $('[data-reset]',c).addEventListener('click',function(){boxes.forEach(function(b){b.checked=false});draw()});
    draw();
  }

  // Demo forms: nothing is sent or stored.
  all('form[data-demo]').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();var t=document.getElementById(f.dataset.demo);t.hidden=false;t.focus();f.reset();if(f.dataset.hide)f.hidden=true});
  });

  // One-minute check. Answers never leave the page.
  var q=$('.quiz');
  if(q){
    var steps=all('fieldset',q),bars=all('.prog i',q),back=$('.back',q),out=$('#result'),at=0;
    var show=function(n,move){at=n;steps.forEach(function(s,i){s.hidden=i!==n});bars.forEach(function(b,i){b.className=i<=n?'on':''});back.hidden=n===0;q.hidden=false;out.hidden=true;if(move)$('input',steps[n]).focus({preventScroll:true})};
    var val=function(n){var i=$('input[name='+n+']:checked',q);return i?i.value:''};
    var CHANGE={
      plants:['Start by counting your plants','Tick what you ate this week. You will see at once which group is missing.','plant-counter.html','Open the plant counter'],
      veg:['Start with one extra portion','Add a handful of spinach, peas or berries to a meal you already make. That is one portion of your five.','recipes.html','See three easy recipes'],
      move:['Start with a 10-minute walk','Walk 10 minutes after lunch every working day. That gives you 50 minutes a week without a gym.','workout-plans.html','Find your workout plan'],
      strong:['Start with one strength session','Do five simple exercises at home for 20 minutes. Next week, do it twice.','strength-training-for-women-over-50.html','See the 20-minute session'],
      sleep:['Start with your evening','Go to bed 15 minutes earlier for a week. Food and training work better when you are rested.','blog-healthy-habits.html','Read how habits stick'],
      done:['You have the basics. Keep going','Your week already meets the main health advice. Now take the next step for your goal.','index.html#goals','Choose your next goal']};
    var GOAL={lose:['weight-loss-workout-plan.html','12-week plan to lose weight'],muscle:['strength-training-plan.html','beginner strength plan'],eat:['healthy-meal-plan.html','4-week meal plan'],energy:['strength-training-for-women-over-50.html','20-minute plan for more strength']};
    var PROD={
      free:['You don\u2019t need a product to start','Use the counter, the recipes and the free 7-dinner guide first.','30-plants-a-week-guide.html','Get the free guide'],
      track:['ZOE App','Take a photo of your meal and see protein, fibre and plants add up. Plans start at \u00a39.99 a month for a year and renew by themselves (Which?, September 2026).','ai-meal-tracker.html','See how photo tracking works'],
      quick:['Daily30','One scoop on your food adds 30+ plants and about 3.5g of fibre. It costs about \u00a345 a month. It contains nuts, so check the pack for allergens.','products.html#daily30','Read about Daily30'],
      person:['Talk to a real expert','See who can help with food, training or pain, and how to check that they are qualified.','expert-support.html','Find the right expert']};
    var bar=function(l,you,goal,pct){return '<div class="cmp"><b>'+l+'<span>'+you+'</span></b><div class="track"><i style="width:'+pct+'%"></i></div><small>'+goal+'</small></div>'};
    var M=[['plants','Plants a week',['Under 10','10 to 19','20 to 29','30 or more'],[20,50,82,100],'ZOE\u2019s target: 30'],
      ['veg','Fruit and veg a day',['0 or 1 portion','2 or 3 portions','4 portions','5 or more'],[10,50,80,100],'NHS advice: at least 5 portions'],
      ['move','Moving a week',['Under 30 minutes','30 to 89 minutes','90 to 149 minutes','150 minutes or more'],[10,40,80,100],'NHS advice: at least 150 minutes'],
      ['strong','Strength days a week',['None','1 day','2 days or more'],[5,50,100],'NHS advice: at least 2 days'],
      ['sleep','Sleep a night',['Under 6 hours','6 hours','7 hours or more'],[45,78,100],'Most adults need 7 to 9 hours']];
    var finish=function(){
      var low='done',min=100,h='';
      // Food comes first: movement and sleep are the first step only when plants and veg are on track.
      var foodOk=+val('plants')>1&&+val('veg')>1;
      M.forEach(function(m,i){var v=+val(m[0]),p=m[3][v];h+=bar(m[1],m[2][v],m[4],p);if(p<min&&(i<2||foodOk)){min=p;low=m[0]}});
      var ch=CHANGE[low],pr=PROD[val('way')],g=GOAL[val('goal')];
      $('#cmp').innerHTML=h;
      $('#first').innerHTML='<h3>'+ch[0]+'</h3><p>'+ch[1]+'</p><p><a href="'+ch[2]+'">'+ch[3]+'</a></p><p>Ready for more? Follow our <a href="'+g[0]+'">'+g[1]+'</a>.</p>';
      $('#maybe').innerHTML='<h3>'+pr[0]+'</h3><p>'+pr[1]+'</p><a href="'+pr[2]+'">'+pr[3]+'</a>';
      q.hidden=true;out.hidden=false;out.focus({preventScroll:true});$('#check').scrollIntoView();
    };
    var next=function(){if(!$('input:checked',steps[at]))return;at<steps.length-1?show(at+1,true):finish()};
    // A tap or click moves on by itself. Keyboard users press Next.
    var ptr=false;
    q.addEventListener('pointerdown',function(){ptr=true});q.addEventListener('keydown',function(){ptr=false});
    all('input',q).forEach(function(i){i.addEventListener('click',function(){if(ptr)setTimeout(next,160)})});
    q.addEventListener('submit',function(e){e.preventDefault();next()});
    back.addEventListener('click',function(){show(at-1,true)});
    $('#again').addEventListener('click',function(){all('input',q).forEach(function(i){i.checked=false});show(0,true)});
    show(0);
  }

  // Meal demo: four example meals with numbers we worked out ourselves.
  var m=$('#mealdata');
  if(m){
    var D=JSON.parse(m.textContent);
    var render=function(){
      var d=D[$('input[name=meal]:checked').value],g=$('input[name=goal]:checked').value,im=$('#mealimg');
      im.src='images/'+d.img+'.webp';im.alt=d.alt;$('#mealname').textContent=d.name;
      $('#kcal').textContent=d.kcal;$('#prot').textContent=d.prot+'g';$('#fib').textContent=d.fib+'g';$('#pl').textContent=d.plants.length;
      $('#fibbar').style.width=Math.round(d.fib/30*100)+'%';$('#fibtxt').textContent='That is '+Math.round(d.fib/30*100)+'% of the 30g of fibre you need in a day.';
      $('#plants').textContent=d.plants.join(', ')+'.';$('#tip').textContent=d.tips[g];
    };
    all('input[name=meal],input[name=goal]').forEach(function(i){i.addEventListener('change',render)});render();
  }

  // Dinner upgrades: base meal plus the ticked upgrades.
  var df=$('#dinnerform');
  if(df){
    var DD=JSON.parse($('#dindata').textContent),ups=$('#ups'),pl=$('.plate',df);
    var ddraw=function(){
      var d=DD[$('input[name=din]:checked',df).value],f=d.base.f,p=d.base.p,n=d.plants.length,on=0;
      all('input',ups).forEach(function(b){if(b.checked){var u=d.up[+b.value];f+=u.f;p+=u.p;n++;on++}});
      var r=Math.round(f);$('#dfib').textContent=r+'g';pl.style.setProperty('--v',Math.min(100,f/30*100));
      $('#dres').innerHTML=on?'<strong>From '+Math.round(d.base.f)+'g to '+r+'g of fibre.</strong> That is '+Math.round(f/30*100)+'% of your day in one dinner, with '+n+(n===1?' plant':' plants')+' and '+Math.round(p)+'g of protein.'+(on===4?' <a href="healthy-meal-plan.html">Now do this for 4 weeks</a>':''):'Your '+d.name.toLowerCase()+' starts at '+r+'g of fibre'+(n?' and '+n+' plants':' and no plants yet')+'. Tap an upgrade.';
    };
    var dset=function(){
      var d=DD[$('input[name=din]:checked',df).value];
      ups.innerHTML=d.up.map(function(u,i){return '<label><input type="checkbox" value="'+i+'"><span><em>'+u.t+'</em><b>+'+Math.max(1,Math.round(u.f))+'g fibre</b></span></label>'}).join('');ddraw();
    };
    all('input[name=din]',df).forEach(function(i){i.addEventListener('change',dset)});ups.addEventListener('change',ddraw);
    df.addEventListener('submit',function(e){e.preventDefault()});dset();
  }

  // Protein calculator. Nothing is stored.
  var pc=$('#protein');
  if(pc){
    var calc=function(){
      var kg=parseFloat($('#kg').value),r=$('input[name=act]:checked').value.split('-'),ok=kg>=40&&kg<=200;
      $('#pout').textContent=ok?(r[1]?Math.round(kg*r[0])+' to '+Math.round(kg*r[1]):Math.round(kg*r[0]))+'g':'\u2013';
      $('#pnote').textContent=!ok?'Type a weight between 40 and 200 kg.':r[1]?'Spread over three meals, that is about '+Math.round(kg*r[0]/3)+' to '+Math.round(kg*r[1]/3)+'g each time.':'Spread over three meals, that is about '+Math.round(kg*r[0]/3)+'g each time.';
    };
    all('input',pc).forEach(function(i){i.addEventListener('input',calc)});pc.addEventListener('submit',function(e){e.preventDefault()});calc();
  }
})();
