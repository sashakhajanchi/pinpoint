
{
const D={
 rug:(c,v)=>`<path d="M14 34H86L82 74H18Z" fill="${c}"/>${v==='ombre'?`<path d="M14 34H86L84 50H16Z" fill="rgba(255,255,255,.35)"/>`:v==='stripe'?`<path d="M17 44H83M16 54H84M17 64H83" stroke="rgba(255,255,255,.55)" stroke-width="4"/>`:v==='flower'?`<circle cx="36" cy="52" r="9" fill="rgba(255,255,255,.6)"/><circle cx="62" cy="58" r="7" fill="rgba(255,255,255,.6)"/><circle cx="56" cy="42" r="4" fill="rgba(255,255,255,.6)"/>`:v==='kilim'?`<path d="M30 54L40 44L50 54L40 64ZM50 54L60 44L70 54L60 64Z" fill="#c8483c"/><path d="M14 34H86" stroke="#c8483c" stroke-width="4"/>`:v==='wave'?`<path d="M18 46Q34 38 50 46T82 46M18 60Q34 52 50 60T82 60" stroke="rgba(255,255,255,.5)" stroke-width="4" fill="none"/>`:`<rect x="24" y="42" width="52" height="24" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3"/>`}<path d="M20 74V80M30 74V80M40 74V80M50 74V80M60 74V80M70 74V80M80 74V80" stroke="${c}" stroke-width="2"/>`,
 round:c=>`<ellipse cx="50" cy="56" rx="36" ry="18" fill="${c}"/><ellipse cx="50" cy="56" rx="24" ry="11" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3"/>`,
 sofa:c=>`<path d="M16 50Q16 36 30 36H70Q84 36 84 50V68H16Z" fill="${c}"/><rect x="10" y="48" width="14" height="24" rx="6" fill="${c}"/><rect x="76" y="48" width="14" height="24" rx="6" fill="${c}"/><path d="M50 40V64M20 58H80" stroke="rgba(0,0,0,.1)" stroke-width="2"/><path d="M20 72V78M80 72V78" stroke="#5a3f2a" stroke-width="4" stroke-linecap="round"/>`,
 settee:c=>`<defs><pattern id="ck" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#e8efe9"/><rect width="5" height="5" fill="${c}"/><rect x="5" y="5" width="5" height="5" fill="${c}"/></pattern></defs><path d="M16 40Q50 26 84 40V56H16Z" fill="#b88a5a"/><rect x="18" y="42" width="64" height="12" rx="4" fill="url(#ck)"/><rect x="16" y="54" width="68" height="12" rx="4" fill="url(#ck)"/><path d="M20 66V80M80 66V80" stroke="#b88a5a" stroke-width="4"/>`,
 table:c=>`<rect x="26" y="44" width="48" height="6" rx="2" fill="${c}"/><path d="M32 50V78M68 50V78" stroke="${c}" stroke-width="4"/><path d="M14 56V80M14 56H24V68H14M86 56V80M86 56H76V68H86" stroke="#2b2b2b" stroke-width="3" fill="none"/><circle cx="44" cy="38" r="5" fill="#e8c15a"/>`,
 shelf:c=>`<rect x="20" y="14" width="60" height="72" fill="${c}"/><path d="M20 32H80M20 50H80M20 68H80" stroke="rgba(0,0,0,.2)" stroke-width="3"/>${[18,36,54].map(y=>[26,32,38,46,52,62,68].map((x,k)=>`<rect x="${x}" y="${y}" width="${k%2?4:5}" height="12" fill="${['#c8483c','#3e5c8a','#e8c15a','#5d8a6a','#efe8dc'][(x+y)%5]}"/>`).join('')).join('')}`,
 nook:c=>`<rect x="14" y="20" width="30" height="30" fill="#dfe8ee"/><path d="M29 20V50M14 35H44" stroke="#fff" stroke-width="2"/><path d="M10 58H58V64H10ZM14 64V80M54 64V80" fill="${c}" stroke="${c}" stroke-width="3"/><rect x="62" y="46" width="28" height="5" fill="${c}"/><path d="M76 51V80" stroke="${c}" stroke-width="4"/>`,
 plates:c=>`${['#d0463b','#e8c15a','#5d8a6a','#3e5c8a','#1d1d1d'].map((k,i)=>`<rect x="${12+i*16}" y="${30+(i%2)*14}" width="13" height="22" rx="3" fill="${k}"/><rect x="${16+i*16}" y="${36+(i%2)*14}" width="5" height="9" rx="1" fill="#fff"/>`).join('')}`,
 dress:c=>`<path d="M40 12L42 26M60 12L58 26" stroke="${c}" stroke-width="2"/><path d="M38 26Q50 34 62 26L64 42L78 86H22L36 42Z" fill="${c}"/><path d="M36 42H64" stroke="rgba(0,0,0,.1)" stroke-width="2"/>`,
 knit:c=>`<path d="M36 12H64L66 40L72 88H28L34 40Z" fill="${c}"/>${[20,30,40,50,60,70,80].map(y=>`<path d="M32 ${y}H68" stroke="rgba(0,0,0,.08)" stroke-width="2"/>`).join('')}`,
 maxi:c=>`<path d="M50 8L40 26M50 8L60 26" stroke="${c}" stroke-width="2"/><path d="M38 26Q50 32 62 26L66 50L74 94H26L34 50Z" fill="${c}"/><path d="M58 60L64 94" stroke="rgba(255,255,255,.5)" stroke-width="2"/>`,
 jorts:c=>`<path d="M26 22H74L80 80L56 82L50 48L44 82L20 80Z" fill="${c}" stroke="#c9d3dd" stroke-width="1.5"/><path d="M26 28H74" stroke="#c9d3dd" stroke-width="3"/>`,
 set:c=>`<path d="M38 12L40 24M62 12L60 24" stroke="${c}" stroke-width="2"/><path d="M36 24Q50 30 64 24L66 44H34Z" fill="${c}"/><path d="M34 50H66L74 88H26Z" fill="${c}"/>`,
 coat:c=>`<path d="M32 14L42 10L50 30L58 10L68 14L82 30L86 90H62L60 44V92H30L40 44L38 90H14L18 30Z" fill="${c}"/><path d="M50 30L60 92" stroke="rgba(0,0,0,.2)" stroke-width="2"/>`,
 jacket:c=>`<path d="M31 18L42 13L50 26L58 13L69 18L81 30L87 76L77 78L70 42V80H30V42L23 78L13 76L19 30Z" fill="${c}"/><path d="M50 26V80" stroke="rgba(255,255,255,.4)" stroke-width="2"/><circle cx="38" cy="38" r="3" fill="#e8c15a"/>`,
 fleece:c=>`<path d="M31 18L42 13Q50 20 58 13L69 18L81 30L87 80L77 82L70 42V86H30V42L23 82L13 80L19 30Z" fill="${c}"/><path d="M46 16L50 30L54 16" stroke="#fff" stroke-width="2" fill="none"/><circle cx="50" cy="34" r="3" fill="#fff"/>`,
 jeans:c=>`<path d="M30 12H70L80 90H58L50 40L42 90H20Z" fill="${c}"/><path d="M30 18H70" stroke="rgba(0,0,0,.2)" stroke-width="3"/><path d="M28 60Q32 66 26 72M72 60Q68 66 74 72" stroke="#efe8dc" stroke-width="2" fill="none"/>`,
 hiker:c=>`<path d="M14 60Q14 42 30 40L46 38Q56 48 76 52Q88 54 88 64V70H14Z" fill="${c}"/><path d="M14 70H88V78H14Z" fill="#3a3a3a"/><path d="M32 44L40 54M38 42L46 52" stroke="#e0a46e" stroke-width="2"/>`,
 flats:c=>`<path d="M14 62Q16 54 30 54H70Q86 54 86 64V68H14Z" fill="${c}"/><path d="M44 54V40M36 46H52" stroke="${c}" stroke-width="3"/>`,
 ring:c=>`<ellipse cx="50" cy="62" rx="20" ry="16" fill="none" stroke="${c}" stroke-width="5"/>${[0,1,2,3,4].map(k=>`<rect x="${40+k*4}" y="36" width="3" height="10" fill="#dfe7ee" transform="rotate(${-20+k*10} 50 46)"/>`).join('')}`,
 pendant:c=>`<path d="M22 20Q50 60 78 20" stroke="${c}" stroke-width="2" fill="none"/><circle cx="50" cy="54" r="12" fill="${c}"/><circle cx="46" cy="50" r="4" fill="#fff" opacity=".6"/>`,
 bracelet:c=>`<ellipse cx="50" cy="54" rx="30" ry="16" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="3 3"/>${[0,1,2,3,4,5].map(k=>`<circle cx="${26+k*10}" cy="${44+Math.abs(k-2.5)*5}" r="4" fill="${c}"/>`).join('')}`
};
const svg=(t,c,v)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${D[t](c,v)}</svg>`;

const DATA={
 A:{
  title:'apartment',sub:'Sasha\'s real board · 14 pins',url:'https://www.pinterest.com/sashakhajanchi13/apartment/',noun:'apartment',
  style:['Warm wood','Scandinavian','Folk patterns','Color pops'],
  palette:['#e0d9ce','#b78b5e','#764426','#3c6982','#77342e','#8b896f'],
  stand:'6 of 14 pins are rugs',standSub:'This board is not a mood board. It is a decision that has not been made yet.',
  groups:['Pick one rug','Living room','Dining','Bathroom'],span:[2,1,1,1],
  gsub:['6 saved between you','Seating, storage, styling','Table and light','One small upgrade'],
  friends:'Roommates',blend:{friend:'my roommate',both:['Warm wood','Green rugs','Velvet seating'],me:['Folk patterns','Color pops'],them:['Calm blues','Clean lines'],mid:'Green wool rug',midSub:'You both saved green rugs, and this one sits between your palettes.'},
  P:[
   {n:'Shade Palette ombré rug',t:'Rug',img:'apt-ombre-rug',h:310,have:0,st:'nanimarquina',g:0,vt:2},
   {n:'Forma rug, indigo and sea blue',t:'Rug',img:'apt-blue-stripe-rug',h:300,have:0,st:'Pampa',g:0,vt:3},
   {n:'Green wool rug',t:'Rug',img:'apt-green-rug',h:310,have:0,st:'Nordic Knots',g:0,vt:4},
   {n:'Swedish flatweave, green and pink',t:'Rug',img:'apt-swedish-flatweave',h:270,have:0,st:'Vintage, no store on the pin',g:0,vt:1},
   {n:'Green rug with blue border',t:'Rug',img:'apt-bordered-rug',h:300,have:0,st:'Find similar with visual search',g:0,vt:2},
   {n:'Mustard floral runner',t:'Rug',img:'apt-floral-rug',h:310,have:0,st:'Find similar with visual search',g:0,vt:1},
   {n:'Carved bench, velvet cushion',t:'Seating',img:'apt-carved-bench',h:260,have:0,st:'Vintage, find similar',g:1,vt:1},
   {n:'Olive velvet sofa',t:'Seating',img:'apt-olive-sofa',h:260,have:1,g:1,vt:2},
   {n:'Blue velvet sofa, walnut base',t:'Seating',img:'apt-blue-sofa',h:240,have:0,st:'Find similar with visual search',g:1,vt:3},
   {n:'Red frame bookshelf wall',t:'Storage',img:'apt-bookshelf',h:280,have:0,st:'Find similar with visual search',g:1,vt:2},
   {n:'Red dresser, star lampshade',t:'Decor',img:'apt-red-dresser',h:280,have:1,g:1,vt:1},
   {n:'Dining table with benches',t:'Dining',img:'apt-dining-benches',h:310,have:1,g:2,vt:1},
   {n:'Paper pendant lamps',t:'Lighting',img:'apt-paper-pendants',h:260,have:0,st:'Find similar with visual search',g:2,vt:3},
   {n:'Blue tile sink, wood mirror',t:'Bathroom',img:'apt-tile-sink',h:310,have:0,st:'How-to idea',g:3,vt:1}
  ]},
 W:{
  title:'euro summer 2025',sub:'Sasha\'s real board · 88 pins, 20 shown',url:'https://www.pinterest.com/sashakhajanchi13/euro-summer-2025/',noun:'wardrobe',
  style:['Euro summer','Embroidery and lace','Olive and cream','Vintage folk'],
  palette:['#f6f2ea','#c2b5a1','#787363','#c9ae5e','#a34641','#593d30'],
  stand:'5 full looks, 15 single pieces',standSub:'The looks show how to wear the pieces. Pinterest uses them to style what you already own.',
  groups:['Dinner out','Beach town','City walk','Market day','Looks to copy'],span:[1,1,1,1,1],
  gsub:['Black, yellow, embroidery','Denim, lace, rope','Stripes and olive','Folk prints','Full outfits from the board'],
  friends:'Trip group',blend:{friend:'my trip friend',both:['Olive and cream','Embroidery'],me:['Vintage folk','Lace'],them:['Stripes','Bold color'],mid:'Olive linen pants',midSub:'You both saved olive pants. Match them on the same day for photos.'},
  P:[
   {n:'Black open-back gown',t:'Dress',img:'w-open-back-gown',h:328,have:0,st:'Vintage, find similar',g:0,vt:4},
   {n:'Yellow ruffle halter',t:'Top',img:'w-yellow-halter',h:330,have:0,st:'Vintage, find similar',g:0,vt:3},
   {n:'Embroidered ballet flats',t:'Shoes',img:'w-embroidered-flats',h:293,have:0,st:'Find similar with visual search',g:0,vt:2},
   {n:'Green pleated fan bag',t:'Bag',img:'w-fan-bag',h:304,have:0,st:'Runway piece, find similar',g:0,vt:1},
   {n:'White denim Bermuda shorts',t:'Shorts',img:'w-white-jorts',h:282,have:1,g:1,vt:2},
   {n:'Floral coin halter',t:'Top',img:'w-floral-halter',h:224,have:0,st:'Vintage, find similar',g:1,vt:3},
   {n:'Olive rope sandals',t:'Shoes',img:'w-rope-sandals',h:288,have:1,g:1,vt:1},
   {n:'Lace crochet kimono',t:'Layer',img:'w-lace-kimono',h:308,have:0,st:'Find similar with visual search',g:1,vt:2},
   {n:'Striped linen shirt',t:'Top',img:'w-striped-shirt',h:275,have:1,g:2,vt:2},
   {n:'Olive linen pants, beaded slits',t:'Pants',img:'w-beaded-slit-pants',h:330,have:0,st:'Find similar with visual search',g:2,vt:4},
   {n:'Green suede Mary Janes',t:'Shoes',img:'w-green-mary-janes',h:170,have:0,st:'Find similar with visual search',g:2,vt:2},
   {n:'Red crane long sleeve',t:'Top',img:'w-crane-tee',h:240,have:1,g:2,vt:1},
   {n:'Embroidered peasant top',t:'Top',img:'w-peasant-top',h:227,have:1,g:3,vt:1},
   {n:'Olive embroidered trousers',t:'Pants',img:'w-embroidered-trousers',h:312,have:0,st:'Find similar with visual search',g:3,vt:3},
   {n:'Block print tunic',t:'Top',img:'w-block-print-tunic',h:194,have:0,st:'Find similar with visual search',g:3,vt:2},
   {n:'Orange cargos at the café',t:'Look',img:'w-orange-cargo-look',h:330,have:0,st:'Shop the look',g:4,vt:3},
   {n:'Smocked top and brown shorts',t:'Look',img:'w-smocked-top-look',h:330,have:0,st:'Shop the look',g:4,vt:2},
   {n:'Crochet tank, brown maxi skirt',t:'Look',img:'w-crochet-skirt-look',h:330,have:0,st:'Shop the look',g:4,vt:2},
   {n:'Brown cami, striped pants',t:'Look',img:'w-brown-cami-look',h:308,have:0,st:'Shop the look',g:4,vt:1},
   {n:'Striped mini and green boots',t:'Look',img:'w-outfit-collage',h:330,have:0,st:'Shop the look',g:4,vt:1}
  ]}
};

const S=[
 {k:'m',intro:1,h:()=>'Pinpoint',b:u=>`${hook(u)}<p class="jump"><button class="go1" data-go="blend">See the blend →</button><span>or jump to</span><button data-go="biz">Business case</button><button data-go="me">About me</button></p><p>I'm Sasha, applying for the PM Intern role on Pinner Actionability. This is a 2-minute click-through of the idea.</p><ul><li><strong>How to view</strong>${PH()?'Tap Next at the bottom, or swipe left or right. Scroll down to see the whole board. Each step has a "Look at" line, and "Why this step" opens the details.':'Click Next, or use the ← → keys. The board on the right changes with each step.'}</li><li><strong>Two boards</strong>Switch between Apartment and Wardrobe at the top. Same idea on a different board.</li><li><strong>About me</strong>My resume is under the Resume button at the top.</li></ul><p class="note">About 2 minutes, ${S.length} steps.</p>`},
 {k:'m',look:u=>`my ${u.P.filter(p=>p.o==='me').length} pins. None decided.`,h:()=>'Saved, but not decided',b:u=>u.mine?`<p>This is your "${u.title}" board. Every pin is a good idea, and none of them has a next step yet.</p><p>Click through to see what this would do with it.</p><p class="note">Your images stay in this browser. Nothing is saved.</p>`:`<p>These are my pins for ${u.noun==='apartment'?'our apartment':'our trip'}. Every pin is a good idea, and none of them has a next step.</p><p>For most boards, the gap between saving and doing is a decision, and usually not one you make alone. ${u.noun==='apartment'?'I share this apartment with roommates.':'I took this trip with friends.'}</p><p>I saw this as a founding campus ambassador for Rodeo: people saved posts and never acted. Friends were what got them to act.</p><div class="stats one"><div><b>44%</b>of Gen Z shoppers talk to friends or family before buying something they found on social. About 1 in 10 buys right away.<small>eMarketer, 2024</small></div></div><p class="note">For the demo, I split my real Pinterest board in half: these are mine, and the other half plays ${u.blend.friend}'s board. Photos belong to their creators. <a href="${u.url}">See the real board</a>.</p>`},
 {k:'b',id:'blend',fits:'New: blend two boards',cta:u=>{const f=fname(u),t=u.P.filter(p=>p.o==='them').length,x=u.P.filter(p=>p.x).length;return INV[U]===0?`<button class="invb">Invite ${f.toLowerCase()} to blend</button>`:INV[U]===1?`<p class="joined">✓ ${f} joined and added ${t} pins</p><button class="invb ovb">Find the overlap</button>`:`<p class="joined">✓ Found ${x} pins where your taste lines up</p>`},look:u=>INV[U]===0?'your pins only. Invite someone to blend.':INV[U]===1?'the two boards side by side.':(PH()?'the Overlap section':'the middle column')+': where your taste lines up.',h:()=>'Blend your board with theirs',b:u=>{const B=u.blend,f=fname(u);if(INV[U]===0)return `<p>These are my ${u.P.filter(p=>p.o==='me').length} pins. Most of these decisions aren't mine alone. Invite ${B.friend} and their board joins mine.</p><p class="note">Try it: tap Invite.</p>`;if(INV[U]===1)return `<p>Here is ${B.friend}'s board next to mine. Different picks, but some of it lines up.</p><p>Pinpoint compares the two, the way Spotify Blend compares two people's music.</p><p class="note">Try it: tap Find the overlap.</p>`;return `<p>Pinpoint pulls the pins where our taste lines up into the middle, even when we saved different pins.</p><ul><li><strong>You both like</strong>${B.both.join(', ')}</li><li><strong>Where you differ</strong>I lean ${B.me.join(' and ').toLowerCase()}. ${f} leans ${B.them.join(' and ').toLowerCase()}.</li><li><strong>Middle ground</strong>${B.mid}. ${B.midSub}</li><li><strong>How it matches</strong>Pinterest already understands what's in a pin, the same tech behind visual search. Pinpoint uses it to compare style, color and item type across both boards.</li></ul><p class="note">As far as I can find, Pinterest has group boards, but nothing that compares two people's taste.</p>`}},
 {k:'p',fits:'New: a Plan tab on the board',look:u=>PH()?'each row. Swipe through the options in each section.':'the columns. Same pins, now sorted into a plan.',h:()=>'Turn it into decisions',b:u=>u.mine?`<p>${u.planText}</p><p>"Someday" becomes a next step.</p>`:u.noun==='apartment'?`<p>Six rugs is not a wishlist. It is a choice. So the plan starts there: pick one rug, then fill in the living room, dining and bathroom around it.</p><p>"Someday" becomes one decision this week.</p><p class="note">It lives as a Plan tab on the board, next to the tabs boards already have.</p>`:`<p>Twenty outfit pins is not a packing list. It is a set of choices. So each part of the trip becomes one: one look for dinner, the beach, the city and the market. The full looks I saved stay as a guide.</p><p>"Someday" becomes four decisions.</p><p class="note">It lives as a Plan tab on the board, next to the tabs boards already have.</p>`},
 {k:'v',fits:'Builds on: group board reactions',look:u=>PH()?'swipe each row. 2 votes means you agree. Tap ▲ to vote.':'the votes. 2 means you both picked it. Tap ▲ to change your vote.',h:()=>'Vote together',b:u=>`<p>It's just the two of us, so each pin gets 0, 1 or 2 votes. 2 means we agree.</p><p>Group boards already have reactions. Pinpoint asks the question reactions are for: which one? A friend without Pinterest can vote from a shared link, which brings them onto Pinterest.</p><p>To keep it moving, the board gets a "decide by" date. Whoever hasn't voted gets one reminder.</p><p class="note">Starts with 2 people, the most common case: roommates, couples, travel buddies. Groups come next.</p><p class="note">Try it: tap ▲ to add or remove your vote. ${fname(u)}'s votes are a sample.</p>`},
 {k:'d',fits:'New: votes become a decision',look:u=>'the pins marked Decided, and any ties.',h:()=>'Decided',b:u=>{const W=winners();return `<p>Where you both voted for the same pin, it's decided. The rest fade but stay saved.</p><ul>${W.map(w=>`<li><strong>${w.g}</strong>${w.tie?`Tie: ${w.ps.map(p=>p.n).join(' or ')}. Talk it out, or ask one more friend.`:w.ps[0].n+(w.n===2?'. You both picked it.':'')}</li>`).join('')}</ul><p>"Someday" becomes a list of decisions you made together.</p>`}},
 {k:'g',fits:'Builds on: Shop the Look, shop similar, Compare',look:u=>PH()?'swipe your list. Tap Need if you already have it.':'only the decided pins. Tap Have or Need.',h:()=>"What's left to get",b:u=>{const W=winners(),ok=W.filter(w=>!w.tie),ps=ok.map(w=>w.ps[0]),need=ps.filter(p=>!p.have),buy=need.filter(p=>p.st!=='How-to idea'),diy=need.length-buy.length,st=new Set(buy.map(p=>p.st)),ties=W.filter(w=>w.tie);return `<p>Only what you decided makes the list. For each pick, one question: have it, or need it?</p><div class="tot"><span>${[buy.filter(p=>!unl(p)).length?`${buy.filter(p=>!unl(p)).length} from a store`:'',buy.filter(unl).length?`${buy.filter(unl).length} similar find${buy.filter(unl).length>1?'s':''}`:'',diy?`${diy} DIY`:''].filter(Boolean).join(', ')}</span><b>${need.length} to get</b></div><p style="margin-top:12px">Pins with a store show it. Pins with no listing show similar finds. Tap a pin to see them.</p>${ties.length?`<p class="note">${ties.map(w=>w.g).join(' and ')} ${ties.length>1?'are':'is'} still a tie, so ${ties.length>1?"they're":"it's"} not on the list yet.</p>`:''}<p class="note">Have marks are a sample. Later they can fill in from a Lens photo of your ${u.noun==='apartment'?'room':'closet'}.</p>`}},
 {k:'v',id:'biz',fits:'For Pinterest',look:u=>'why Pinterest would build it, and how to measure it.',h:()=>'Why Pinterest should build it',b:u=>`<div class="short"><b>In short</b><ul><li><strong>Who</strong>Gen Z deciding with roommates and travel friends, Pinterest's biggest and fastest-growing group.</li><li><strong>Money</strong>Decided buyers are the best clicks for advertisers, and every vote link brings in a second person.</li><li><strong>Metric</strong>Decisions made per shared board.</li></ul></div><p>The detail:</p><div class="stats"><div><b>1.5B</b>pins saved every week<small>Pinterest, via Sprout Social</small></div><div><b>57%</b>of Pinterest users are Gen Z, its fastest-growing group<small>Pinterest Q3 2026 results</small></div><div><b>1 in 3</b>Gen Z shoppers often or always ask someone's opinion before buying clothes<small>Harris Poll, 2024</small></div><div><b>#1</b>hardest part of planning a trip: coordinating with other people<small>YouGov, 2027</small></div></div><p class="sec">How it fits</p><ul><li><strong>Already on Pinterest</strong>Group boards and reactions, Shop the Look, Compare, Styled for you, Restyle and Assistant. They help one person find more.</li><li><strong>What Pinpoint adds</strong>Deciding together: blending two boards, turning votes into one pick, skipping what you own. It lives as a Plan tab on the board.</li><li><strong>Start with</strong>Shared homes and group trips, where the decision is already shared.</li></ul><p class="sec">The business case</p><ul><li><strong>Revenue</strong>A decided buyer is the most valuable click an advertiser can get. Pinpoint adds ad space at the decision moment: sponsored similar finds that fit both people's taste. That lines up with Pinterest's own priorities, AI shopping and advertiser results, after Q3 revenue came in below its forecast.</li><li><strong>Growth</strong>Every blend and vote needs a second person. Friends without Pinterest join to vote, which builds an invite loop into the product, aimed at Gen Z.</li><li><strong>Retention</strong>A shared decision brings both people back: new votes, a tie to settle, a list to finish.</li><li><strong>Better data</strong>Have, Need and Decided tell Pinterest what people own and chose, so ads and suggestions stop showing a seventh rug.</li><li><strong>The risk</strong>Marking what you have means fewer things to buy. The bet is that fewer, higher-intent clicks are worth more than browsing. The first test checks it by tracking shopping clicks per decision, not per pin.</li></ul><p class="sec">How I'd measure it</p><ul><li><strong>North star</strong>Decisions made per shared board.</li><li><strong>Supporting</strong>Boards blended, friends brought in by vote links, and decided picks that get bought or done.</li><li><strong>Guardrail</strong>Saves and board visits hold steady. Pinpoint should turn saves into action, not replace saving.</li></ul><p>First test: Blend and voting on shared apartment and trip boards for a small group, compared with boards without it.</p><p class="note">Sources: <a href="https://sproutsocial.com/insights/pinterest-statistics/" target="_blank" rel="noopener">Sprout Social on Pinterest saves</a>, <a href="https://www.mediapost.com/publications/article/419167/pinterest-builds-out-ad-stack-reports-user-boost.html" target="_blank" rel="noopener">MediaPost on Q3 2026 results</a>, <a href="https://quartr.com/events/pinterest-inc-pins-q3-2026_o0uP7Iy8" target="_blank" rel="noopener">Q3 2026 results</a>, <a href="https://yougov.com/en-us/articles/55906-us-travel-decision-journey-2027" target="_blank" rel="noopener">YouGov travel report</a>, <a href="https://www.emarketer.com/content/3-ways-gen-z-paving-own-path-to-purchase" target="_blank" rel="noopener">eMarketer</a>, <a href="https://theharrispoll.com/wp-content/uploads/2024/09/Tear-Sheet-Apparel-Fall-2024.pdf" target="_blank" rel="noopener">Harris Poll</a>.</p>`},
 {k:'v',id:'me',h:()=>'Sasha Khajanchi',b:u=>`<p>UC Berkeley, Political Economy with a minor in Design, class of 2028. Applying for the Product Manager Intern role on Pinner Actionability.</p><p>sasha.khajanchi@berkeley.edu</p><p><button class="rl">View my resume</button></p><h3 class="me-h">Outside of work</h3><ul class="me"><li><strong>Photography</strong>I just made my first photo zine. <a href="https://heyzine.com/flip-book/b6627223cf.html">Flip through it</a>.</li><li><strong>Cooking for a crowd</strong>Garlic cream cheese buns, pesto rigatoni, and a roasted sweet potato and pomegranate salad from a recent dinner.<span class="cook"><img src="photos/me-cook-bread.jpg" alt="Tray of garlic cream cheese buns"><img src="photos/me-cook-dinner.jpg" alt="Pesto rigatoni and a sweet potato pomegranate salad"></span></li><li><strong>Currently reading</strong><em>Fruitfly</em></li></ul><p class="note">A concept sketch, not a Pinterest product. Built from my real boards. Photos are from my Pinterest boards and belong to their creators. Have/need marks and votes are sample.</p>`}
];

{const SET={A:{o:'m t m m t m m t t m m t t t',x:[2,4,6,8],rv:[2,8,11,13],mv:[2,8,12,13]},W:{o:'m t m m t t t m t m m t m t t m t m t m',x:[5,9,12,13],rv:[0,4,9,13,16],mv:[0,4,9,12,15]}};
 for(const k in SET){const c=SET[k];c.o.split(' ').forEach((o,j)=>{const p=DATA[k].P[j];if(!p)return;p.o=o==='m'?'me':'them';p.x=c.x.includes(j);p.vt=c.rv.includes(j)?1:0;p.mv=c.mv.includes(j)?1:0})}}
const world=document.getElementById('world'),stage=document.getElementById('stage'),cardsEl=document.getElementById('cards'),body=document.getElementById('body');
let U='A',i=0,mine={};
const CW=220,GAP=34,PH=()=>innerWidth<=900,WW=()=>PH()?CW*2+GAP:1240;
const unl=p=>p.t!=='Look'&&p.st!=='How-to idea'&&(p.unl!=null?p.unl:/similar|no store|shop the look|vintage/i.test(p.st||''));
const simQ=p=>{if(p.sim&&p.sim.length)return p.sim;return simQ0(p).map(q=>({q}))};
const simQ0=p=>{const u=DATA[U],a=p.n.replace(/,.*$/,''),b=`${(u.style[0]||'').toLowerCase()} ${p.t.toLowerCase()}`.trim();return /vintage/i.test(p.st)?[a,a+' vintage']:[a,b]};
const pinS=q=>'https://www.pinterest.com/search/pins/?q='+encodeURIComponent(q);
function build(){
 const u=DATA[U];
 document.getElementById('bt').textContent=u.title;document.getElementById('bs').textContent=u.sub;
 cardsEl.innerHTML=u.P.map((p,k)=>`<div class="card" id="c${k}"><div class="art${p.img?' ph':''}" style="background:${p.img?'#e9e4da':`color-mix(in srgb,${p.c} 20%,#f6f3ec)`}">${p.img?`<img src="${p.src||`photos/${p.img}.jpg`}" alt="${p.n}" loading="lazy">`:svg(p.d,p.c,p.v)}<span class="chip">${p.t}</span><button class="own" data-o="${k}"></button><button class="vote" data-v="${k}"></button></div><div class="cname">${p.n}</div><div class="buy"></div></div>`).join('');
 const types={};u.P.forEach(p=>types[p.t]=(types[p.t]||0)+1);
 const tl=Object.entries(types).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=tl[0][1];
  document.getElementById('sum').innerHTML=`<div class="sbox"><h4>Style</h4><div class="words">${u.style.map(w=>`<span>${w}</span>`).join('')}</div></div><div class="sbox"><h4>Color palette</h4><div class="pal">${u.palette.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div><div class="sbox types"><h4>Item types</h4>${tl.map(([t,n])=>`<div><span>${t}</span><b style="width:${n/mx*100}%"></b><span>${n}</span></div>`).join('')}</div><div class="sbox"><h4>What stands out</h4><div class="big">${u.stand}<small>${u.standSub}</small></div></div>`;
 const B=u.blend;document.getElementById('bsum').innerHTML=B?`<div class="sbox"><h4>You both like</h4><div class="words">${B.both.map(w=>`<span>${w}</span>`).join('')}</div></div><div class="sbox"><h4>${B.me.length?'You lean':'Your style'}</h4><div class="words">${(B.me.length?B.me:u.style.slice(2,4)).map(w=>`<span>${w}</span>`).join('')}</div></div><div class="sbox"><h4>They lean</h4><div class="words">${(B.them.length?B.them:['Not blended yet']).map(w=>`<span>${w}</span>`).join('')}</div></div><div class="sbox mid"><h4>Middle ground</h4><div class="big">${B.mid}<small>${B.midSub}</small></div></div>`:'';
 mine={};u.P.forEach((p,k)=>{if(p.mv)mine[k]=true});
}
let WHY=true;
function hook(u){const P=u.P,n=P.length,ap=u.noun==='apartment',me=P.filter(p=>p.o==='me').length,th=n-me,W0=['zero','one','two','three','four','five','six','seven','eight','nine'],w=x=>x<10?W0[x]:x,cap=t=>t[0].toUpperCase()+t.slice(1),rugs=P.filter(p=>p.t==='Rug').length,dec=u.groups.filter((g,gi)=>P.some(p=>p.g===gi&&p.t!=='Look')).length,W=winners(),get=W.filter(x=>!x.tie).map(x=>x.ps[0]).filter(p=>!p.have).length;
 return `<p class="tagline">From saved inspiration to shared decisions.</p><p class="hook">${ap?`I saved ${n} pins for our apartment. ${cap(w(rugs))} of them are rugs. We haven't bought a single one.`:`I saved ${n} outfit pins for a trip. I still couldn't decide what to pack.`}</p><p class="pitch">Pinpoint helps friends blend their boards, vote on their favorites, and turn shared inspiration into an actionable plan.</p><p class="exl">Example outcome from this demo</p><div class="flow"><span><b>${n}</b>pins on 2 boards<small>${me} mine + ${th} ${fname(u).toLowerCase()}'s</small></span><i>→</i><span><b>${dec}</b>decisions</span><i>→</i><span class="end"><b>${get}</b>things to get</span></div>`}const INV={A:0,W:0,Y:0};const BI=()=>S.findIndex(x=>x.k==='b');
const fname=u=>{const f=(u.blend&&u.blend.friend||'a friend').replace(/^my /,'').replace(/^a /,'');return f[0].toUpperCase()+f.slice(1)};
function winners(){const u=DATA[U],P=u.P,v=k=>P[k].vt+(mine[k]?1:0);return u.groups.map((g,gi)=>{const ks=P.map((_,k)=>k).filter(k=>P[k].g===gi&&P[k].t!=='Look');if(!ks.length)return null;const m=Math.max(...ks.map(v));if(m===0)return null;const top=ks.filter(k=>v(k)===m);return {g,n:m,tie:top.length>1,ks:top,ps:top.map(k=>P[k])}}).filter(Boolean)}
function masonry(list,x0,cols,y0){const h=Array(cols).fill(y0),pos={};list.forEach(k=>{const p=DATA[U].P[k];let c=h.indexOf(Math.min(...h));pos[k]=[x0+c*(CW+GAP),h[c],p.h];h[c]+=p.h+74});return [pos,Math.max(...h)]}
function layout(s){
 const u=DATA[U],P=u.P,all=P.map((_,k)=>k),L=[],ph=PH();let pos={},bottom=0;
 if(s.k==='g'){const ok=winners().filter(w=>!w.tie),ks=ok.map(w=>w.ks[0]),hide=all.filter(k=>!ks.includes(k));
  if(ph){L.push([0,0,'Your list',`${ks.length} decided picks`,WW()]);const [a,b]=masonry(ks,0,2,90);pos=a;bottom=b}
  else{ok.forEach((w,j)=>{const k=w.ks[0],x=j*(CW+GAP+30);pos[k]=[x,90,Math.min(P[k].h,300)];L.push([x,0,w.g,'Decided',CW]);bottom=Math.max(bottom,90+Math.min(P[k].h,300)+80)})}
  hide.forEach(k=>{pos[k]=[0,90,P[k].h]});return {pos,bottom,L,hide}}
 if(s.k==='b'||(BI()>i)){const me=all.filter(k=>P[k].o==='me'),th=all.filter(k=>P[k].o==='them'),fr=fname(u)+"'s",ph2=INV[U]===2&&s.k==='b',y0=ph2?document.getElementById('bsum').offsetHeight+40:0;
  if(s.k!=='b'||INV[U]===0){const [a,b]=masonry(me,0,ph?2:5,s.k==='b'?90:(ph?120:110));pos=a;bottom=b;th.forEach(k=>{pos[k]=[ph?0:4*(CW+GAP),s.k==='b'?90:110,P[k].h]});if(s.k==='b')L.push([0,0,'Mine',`${me.length} pins · not blended yet`,ph?WW():1240]);return {pos,bottom,L,hide:th}}
  if(INV[U]===1){if(ph){const [a,b]=masonry(me,0,2,90),[c,d]=masonry(th,0,2,b+100);pos={...a,...c};bottom=d;L.push([0,0,'Mine',`${me.length} pins`,WW()],[0,b+10,fr,`${th.length} pins`,WW()])}else{const [a,b]=masonry(me,0,2,90),[c,d]=masonry(th,3*(CW+GAP),2,90);pos={...a,...c};bottom=Math.max(b,d);L.push([0,0,'Mine',`${me.length} pins`,2*(CW+GAP)-GAP],[3*(CW+GAP),0,fr,`${th.length} pins`,2*(CW+GAP)-GAP])}return {pos,bottom,L}}
  const ov=all.filter(k=>P[k].x),m2=me.filter(k=>!P[k].x),t2=th.filter(k=>!P[k].x);
  if(ph){let y=y0;[['Overlap',ov,'Same taste, from both boards'],['Mine',m2,''],[fr,t2,'']].forEach(([n,ks,sb])=>{L.push([0,y,n,sb||`${ks.length} pins`,WW()]);const [a,b]=masonry(ks,0,2,y+90);Object.assign(pos,a);y=b+20});bottom=y}
  else{[[0,2,'Mine',m2,''],[2*(CW+GAP),1,'Overlap',ov,'Same taste'],[3*(CW+GAP),2,fr,t2,'']].forEach(([x,c,n,ks,sb])=>{L.push([x,y0,n,sb||`${ks.length} pins`,c*(CW+GAP)-GAP]);const [a,b]=masonry(ks,x,c,y0+90);Object.assign(pos,a);bottom=Math.max(bottom,b)})}
  return {pos,bottom,L}}
 if(s.k==='m'||s.k==='r'){const y0=s.k==='r'?Math.max(210,document.getElementById('sum').offsetHeight+40):(ph?120:110);[pos,bottom]=masonry(all,0,ph?2:5,y0)}
 else if(ph&&s.k==='c'){
  const n=all.filter(k=>!P[k].have&&P[k].t!=='Look').length,h=all.filter(k=>P[k].have).length;[pos,bottom]=masonry(all,0,2,100);
  L.push([0,0,`Have ${h} · Need ${n}`,'Tap any pin to switch it',WW()]);
 } else if(ph&&s.k==='s'){
  const has=all.filter(k=>P[k].have),need=all.filter(k=>!P[k].have);
  const [a,b1]=masonry(need,0,2,90),[b,b2]=masonry(has,0,2,b1+100);pos={...a,...b};bottom=b2;
  L.push([0,0,`Still need`,`${need.filter(k=>P[k].t!=='Look').length} items`,WW()],[0,b1+10,`Already have`,`${has.length} items`,WW()]);
 } else if(ph){
  const G=u.groups.map(()=>[]);all.forEach(k=>G[P[k].g].push(k));let y=0;
  G.forEach((g,gi)=>{if(s.k==='v'||s.k==='d')g.sort((a,b)=>(P[b].vt+(mine[b]?1:0))-(P[a].vt+(mine[a]?1:0)));L.push([0,y,u.groups[gi],u.gsub[gi],WW()]);g.forEach((k,j)=>{pos[k]=[(j%2)*(CW+GAP),y+90+Math.floor(j/2)*212,150]});y+=90+Math.ceil(g.length/2)*212+20});bottom=y;
 }
 else if(s.k==='c'||s.k==='s'){
  const has=all.filter(k=>P[k].have),need=all.filter(k=>!P[k].have);
  const [a,b1]=masonry(need,0,3,90),[b,b2]=masonry(has,3*(CW+GAP)+40,2,90);pos={...a,...b};bottom=Math.max(b1,b2);
  L.push([0,0,`Still need`,`${need.filter(k=>P[k].t!=='Look').length} items`],[3*(CW+GAP)+40,0,`Already have`,`${has.length} items`]);
 } else {
  const G=u.groups.map(()=>[]);all.forEach(k=>G[P[k].g].push(k));
  const tot=u.span.reduce((a,b)=>a+b,0),W=1240/tot,sc=s.k==='v'||s.k==='d';let cx=0;
  G.forEach((g,gi)=>{if(sc)g.sort((a,b)=>(P[b].vt+(mine[b]?1:0))-(P[a].vt+(mine[a]?1:0)));const sp=u.span[gi];g.forEach((k,j)=>{const y=90+Math.floor(j/sp)*212;pos[k]=[(cx+j%sp)*W,y,150];bottom=Math.max(bottom,y+212)});L.push([cx*W,0,u.groups[gi],u.gsub[gi],sp*W-30]);cx+=sp});
 }
 return {pos,bottom,L};
}
let lastH=700;
function fit(H){
 const ph=PH(),ww=WW(),panel=document.getElementById('panel');
 if(ph&&panel.parentNode!==stage)stage.prepend(panel);if(!ph&&panel.parentNode===stage)document.body.insertBefore(panel,stage.nextSibling);
 world.style.height=H+'px';world.style.width=ww+'px';world.classList.toggle('phone',ph);
 const W=stage.clientWidth,SH=stage.clientHeight;
 if(ph){document.getElementById('spacer').style.height='0px';pboard.style.top=(panel.offsetHeight+22)+'px';renderPhone()}
 else{const ax=440,ay=16,aw=W-ax-28,ah=SH-36,sc=Math.min(aw/1240,ah/H);document.getElementById('spacer').style.height='0px';world.style.transform=`translate(${ax+(aw-1240*sc)/2}px,${ay+(ah-H*sc)/2}px) scale(${sc})`}
}
const pop=document.getElementById('pop');let pk=-1;
function drawPop(){const u=DATA[U],p=u.P[pk];if(!p)return;const v=p.vt+(mine[pk]?1:0),look=p.t==='Look',k=S[i].k,get=k==='g'&&!look,vote=k==='v'||k==='d',own=(k==='b'||i<BI())?(p.o==='me'?'Mine':fname(u)+"'s"):'';
 const acts=[get?`<button class="hv ${p.have?'on':'need'}">${p.have?'✓ Have it':'Need it'}</button>${p.have||unl(p)?'':`<span>Get it at <b>${p.st||'Find similar'}</b></span>`}`:'',vote?`<button class="vt ${mine[pk]?'on':''}">${v===2?'▲ 2 · agree':'▲ '+v}</button>`:'',!get&&!vote&&own?`<span>${own} pin</span>`:''].join('');
 const hint=get?(p.have?(u.noun==='apartment'?'Already in the apartment.':'Already in the closet.')+' Tap to undo.':'Tap Need it if you already own it.'):vote?'Tap ▲ to add or remove your vote.':'';
 pop.innerHTML=`<button class="x">Close</button><div><div class="pt">${p.t}</div><div class="pn">${p.n}</div></div>${p.img?`<img src="${p.src||`photos/${p.img}.jpg`}" alt="${p.n}">`:''}${acts?`<div class="acts">${acts}</div>`:''}${get&&!p.have&&unl(p)?`<div class="sim"><div class="simh">No product listed on this pin. Similar finds:</div><div class="simr">${simQ(p).map(x=>`<a href="${pinS(x.q)}" target="_blank" rel="noopener"><span>${esc(x.q)} ↗</span>${x.why?`<small>${esc(x.why)}</small>`:''}</a>`).join('')}</div></div>`:''}${hint?`<div class="hint">${hint}</div>`:''}`}
cardsEl.addEventListener('click',e=>{if(e.target.closest('[data-o],[data-v]'))return;const c=e.target.closest('.card');if(!c)return;pk=+c.id.slice(1);drawPop();pop.classList.add('on')},true);
pop.addEventListener('click',e=>{const p=DATA[U].P[pk];
 if(e.target.closest('.x')||e.target===pop){pop.classList.remove('on');render();return}
 if(e.target.closest('.hv')){p.have=p.have?0:1;if(!p.st)p.st='Find similar';drawPop()}
 if(e.target.closest('.vt')){mine[pk]=!mine[pk];drawPop()}});
body.addEventListener('click',e=>{const t=e.target.closest('.tgl');if(!t)return;WHY=!WHY;const w=t.parentNode;w.classList.toggle('open',WHY);t.setAttribute('aria-expanded',WHY);t.querySelector('i').textContent=WHY?'–':'+';fit(lastH)});
document.getElementById('sheet').addEventListener('click',e=>{if(e.target.closest('.grab'))e.currentTarget.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='Escape'){pop.classList.remove('on');document.getElementById('sheet').classList.remove('on')}});
function render(){
 const s=S[i],u=DATA[U],P=u.P,{pos,bottom,L,hide}=layout(s);const hid=new Set(hide||[]);
 const cls={read:['r'].includes(s.k),check:s.k==='g',shop:s.k==='g',dim:false,voting:s.k==='v'||s.k==='d',blend:s.k==='b'&&INV[U]===2,decide:s.k==='d',hideTitle:!['m'].includes(s.k)};
 Object.entries(cls).forEach(([c,on])=>world.classList.toggle(c,on));
 const WN=s.k==='d'?winners():null,wk=WN?new Set(WN.flatMap(w=>w.ks)):null,wt=WN?new Set(WN.filter(w=>w.tie).flatMap(w=>w.ks)):null;
 P.forEach((p,k)=>{const e=document.getElementById('c'+k),[x,y,h]=pos[k];e.classList.toggle('both',!!p.x&&s.k==='b'&&INV[U]===2);e.classList.toggle('gone',hid.has(k));e.classList.toggle('win',!!wk&&wk.has(k));e.classList.toggle('lose',!!wk&&!wk.has(k));e.querySelector('.chip').textContent=wk&&wk.has(k)?(wt.has(k)?'Tie':'Decided'):(s.k==='b'&&p.x?(p.o==='me'?'Mine':fname(u)+"'s"):p.t);e.classList.toggle('tie',!!wt&&wt.has(k));
  e.style.left=x+'px';e.style.top=y+'px';e.querySelector('.art').style.height=h+'px';
  e.classList.toggle('has',!!p.have);e.classList.toggle('need',!p.have);
  e.querySelector('.own').textContent=p.t==='Look'?'Guide':(p.have?'Have':'Need');
  e.querySelector('.buy').innerHTML=p.have?'':unl(p)?(p.sim?`<b>${p.sim.length} similar finds →</b>`:`No listing · <b>Similar finds →</b>`):`<b>${p.st}</b>`;
  const vb=e.querySelector('.vote');{const n=p.vt+(mine[k]?1:0);vb.textContent=n===2?'▲ 2 · agree':'▲ '+n;vb.classList.toggle('agree',n===2)}vb.classList.toggle('on',!!mine[k]);vb.setAttribute('aria-label','Upvote '+p.n)});
 document.getElementById('lbls').innerHTML=L.map(([x,y,t,sm,w])=>`<div class="lbl show" style="left:${x}px;top:${y}px;width:${w?w+'px':'auto'}">${t}<small>${sm}</small></div>`).join('');
 lastH=Math.max(bottom,PH()?300:700);
 {const mn=P.filter(p=>p.o==='me').length,pre=i<BI()||(s.k==='b'&&!INV[U]);document.getElementById('bs').textContent=pre?`My pins · ${mn}`:`Our pins · ${P.length}`}
 document.getElementById('step').textContent=`Step ${i+1} of ${S.length}`;
 document.getElementById('bar').style.width=((i+1)/S.length*100)+'%';
 document.getElementById('h').textContent=s.h(u);
 const cta=s.cta?s.cta(u):'';const lk=(s.look?`<p class="look"><b>Look at:</b> ${s.look(u)}</p>`:'')+(s.fits?`<p class="fits">${s.fits}</p>`:'')+cta;const sh=document.getElementById('sheet');sh.classList.remove('on');
 if(!PH())body.innerHTML=lk+s.b(u);
 else if(s.intro)body.innerHTML=`${hook(u)}<p class="look">A product idea for Pinterest's Pinner Actionability team, by Sasha Khajanchi.</p><p class="look" style="color:var(--ink)">Tap any pin to play with it. Tap Next to see how it works.</p><p class="jump"><button class="go1" data-go="blend">See the blend →</button><span>or jump to</span><button data-go="biz">Business case</button><button data-go="me">About me</button></p>`;
 else if(i===S.length-1)body.innerHTML=s.b(u);
 else{body.innerHTML=lk+`<div class="why${WHY?' open':''}"><button class="tgl" aria-expanded="${WHY}"><span>Why this step</span><i>${WHY?'–':'+'}</i></button><div class="wb">${s.b(u)}</div></div>`}document.getElementById('cnt').textContent=`${i+1} / ${S.length}`;fit(lastH);
 document.getElementById('prev').disabled=i===0;
 document.getElementById('next').textContent=i===S.length-1?'Start over':(i===0?'Start':'Next');
}
function go(n){const was=S[i].k;if(was==='b'&&n>i)INV[U]=2;i=n;render();if(PH())stage.scrollTo({top:0,behavior:'smooth'});if(S[i].k==='r'&&was!=='r'){world.classList.remove('scanning');void world.offsetWidth;world.classList.add('scanning')}}
cardsEl.addEventListener('click',e=>{const P=DATA[U].P,v=e.target.closest('[data-v]'),o=e.target.closest('[data-o]');
 if(o&&S[i].k==='g'){const p=P[o.dataset.o];p.have=p.have?0:1;if(!p.st)p.st='Find similar';render()}
 if(v){const k=v.dataset.v;mine[k]=!mine[k];render()}});
const rv=document.getElementById('rv'),openR=()=>{rv.classList.add('on');try{history.replaceState(null,'',location.pathname+location.search+'#resume')}catch(e){}},closeR=()=>{rv.classList.remove('on');try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
document.getElementById('rb').onclick=openR;document.getElementById('rx').onclick=closeR;rv.addEventListener('click',e=>{if(e.target===rv)closeR()});
body.addEventListener('click',e=>{const jg=e.target.closest('[data-go]');if(jg){const n=S.findIndex(x=>x.id===jg.dataset.go);if(n>=0){if(n>BI())INV[U]=2;go(n)}return}if(e.target.closest('.rl'))openR();if(e.target.closest('.tryb'))openUp()});
addEventListener('hashchange',()=>{if(location.hash==='#resume')rv.classList.add('on')});
if(location.hash==='#resume')rv.classList.add('on');
const panel=document.getElementById('panel');
const pboard=document.getElementById('pboard');
function renderPhone(){
 const s=S[i],u=DATA[U],P=u.P,k=s.k,all=P.map((_,j)=>j),me=all.filter(j=>P[j].o==='me'),th=all.filter(j=>P[j].o==='them'),gi=S.findIndex(x=>x.k==='g'),fr=fname(u)+"'s";
 const keep={};if(pboard.dataset.step==String(i)+U)pboard.querySelectorAll('.snap').forEach(e=>keep[e.dataset.row]=e.scrollLeft);
 const src=p=>p.src||`photos/${p.img}.jpg`,vv=j=>P[j].vt+(mine[j]?1:0);
 const W=k==='d'||k==='g'?winners():[],win=new Set(W.filter(w=>!w.tie).flatMap(w=>w.ks)),tie=new Set(W.filter(w=>w.tie).flatMap(w=>w.ks));
 const card=(j,mode)=>{const p=P[j];let chip='',extra='',cls='';
  if(k==='b'&&INV[U]===2&&p.x){chip=`<span class="pchip">${p.o==='me'?'Mine':fr}</span>`;cls=' x'}
  if(k==='v'||k==='d'){const n=vv(j);extra+=`<button class="pv ${n===2?'agree':mine[j]?'on':''}" data-pv="${j}" aria-label="Vote">${n===2?'▲ 2 · agree':'▲ '+n}</button>`}
  if(k==='d'){if(win.has(j))chip='<span class="pchip ok">Decided</span>';else if(tie.has(j))chip='<span class="pchip tie">Tie</span>';else cls+=' lose'}
  let buy='';if(k==='g'){extra+=`<button class="po ${p.have?'have':''}" data-po="${j}">${p.have?'✓ Have':'Need'}</button>`;buy=p.have?'<div class="pb">Already have it</div>':unl(p)?'<div class="pb">No listing · <b>Similar finds →</b></div>':`<div class="pb"><b>${p.st}</b></div>`}
  return `<div class="pc${cls}" data-pk="${j}"><div class="pi"><img src="${src(p)}" alt="${p.n}" loading="lazy">${chip}${extra}</div><div class="pn">${p.n}</div>${buy}</div>`};
 const auto=(id,t,sub,ks,rev)=>ks.length?`<div class="prow" id="${id}"><div class="prh"><b>${t}</b><small>${sub}</small></div><div class="auto${rev?' rev':''}" style="--d:${Math.max(18,ks.length*5)}s"><div class="track">${ks.concat(ks).map((j,n)=>n<ks.length?card(j):card(j).replace('class="pc','aria-hidden="true" class="pc')).join('')}</div></div></div>`:'';
 const snap=(id,t,sub,ks)=>ks.length?`<div class="prow" id="${id}"><div class="prh"><b>${t}</b><small>${sub}</small></div><div class="snap" data-row="${id}">${ks.map(j=>card(j)).join('')}</div><div class="dots">${ks.map((_,n)=>`<i class="${n?'':'on'}"></i>`).join('')}</div></div>`:'';
 let h='';
 if(i<BI()||(k==='b'&&INV[U]===0))h=auto('rMine','Mine',`${me.length} pins`,me);
 else if(k==='b'&&INV[U]===1)h=auto('rMine','Mine',`${me.length} pins`,me)+auto('rThem',fr,`${th.length} pins`,th,1);
 else if(k==='b'){const ov=all.filter(j=>P[j].x);h=`<div class="pins">${document.getElementById('bsum').innerHTML}</div>`+auto('rOv','Overlap','Same taste, from both boards',ov)+auto('rMine','Mine',`${me.filter(j=>!P[j].x).length} pins`,me.filter(j=>!P[j].x),1)+auto('rThem',fr,`${th.filter(j=>!P[j].x).length} pins`,th.filter(j=>!P[j].x))}
 else if(k==='g'){const ks=W.filter(w=>!w.tie).map(w=>w.ks[0]);h=`<p class="swipe">Swipe your list →</p>`+snap('rList','Your list',`${ks.length} decided picks`,ks)}
 else if(gi>i&&(k==='p'||k==='v'||k==='d')){h=`<p class="swipe">Swipe each row →</p>`+u.groups.map((g,n)=>{let ks=all.filter(j=>P[j].g===n);if(k!=='p')ks=ks.slice().sort((a,b)=>vv(b)-vv(a));if(k==='d')ks=ks.filter(j=>P[j].t!=='Look');return snap('rg'+n,g,`${ks.length} options`,ks)}).join('')}
 else h=auto('rAll','Our board',`${P.length} pins`,all);
 pboard.innerHTML=h;pboard.dataset.step=String(i)+U;
 pboard.querySelectorAll('.snap').forEach(e=>{if(keep[e.dataset.row]!=null)e.scrollLeft=keep[e.dataset.row];const d=e.nextElementSibling;const upd=()=>{const w=e.firstElementChild?e.firstElementChild.offsetWidth+12:1,n=Math.round(e.scrollLeft/w);[...d.children].forEach((x,m)=>x.classList.toggle('on',m===n))};e.addEventListener('scroll',upd,{passive:true});upd()});
}
pboard.addEventListener('click',e=>{
 const v=e.target.closest('[data-pv]'),o=e.target.closest('[data-po]'),c=e.target.closest('[data-pk]');
 if(v){const j=+v.dataset.pv;mine[j]=!mine[j];render();return}
 if(o){const p=DATA[U].P[+o.dataset.po];p.have=p.have?0:1;if(!p.st)p.st='Find similar';render();return}
 if(c){pk=+c.dataset.pk;drawPop();pop.classList.add('on')}});
pboard.addEventListener('touchstart',e=>{const a=e.target.closest('.auto');if(a){a.classList.add('hold');clearTimeout(a._t)}},{passive:true});
pboard.addEventListener('touchend',e=>{const a=e.target.closest('.auto');if(a)a._t=setTimeout(()=>a.classList.remove('hold'),1800)},{passive:true});
function scrollRow(id){setTimeout(()=>{const r=document.getElementById(id);if(r&&PH())stage.scrollTo({top:r.offsetTop+pboard.offsetTop-12,behavior:'smooth'})},350)}
let tx=0,ty=0;stage.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(e.target.closest&&e.target.closest('#pboard .snap,#pboard .auto'))return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){dx<0?next():prev()}},{passive:true});
function setU(x){U=x;['A','W'].forEach(k=>document.getElementById('t'+k).setAttribute('aria-pressed',x===k));build();render()}
document.getElementById('tA').onclick=()=>setU('A');document.getElementById('tW').onclick=()=>setU('W');
const upEl=document.getElementById('up'),upf=document.getElementById('upf'),upgo=document.getElementById('upgo'),ust=document.getElementById('ust');let upFiles=[],sampleP=null;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openUp(){upEl.classList.add('on');try{if(window.claude&&!sampleP)sampleP=window.claude.use('sample')}catch(e){}}
document.getElementById('upx').onclick=()=>upEl.classList.remove('on');upEl.addEventListener('click',e=>{if(e.target===upEl)upEl.classList.remove('on')});
upf.onchange=()=>{upFiles=[...upf.files].filter(f=>f.type.startsWith('image/')).slice(0,12);document.getElementById('upt').innerHTML='';upFiles.forEach(f=>{const im=new Image();im.src=URL.createObjectURL(f);im.alt='';document.getElementById('upt').appendChild(im)});document.getElementById('upl').textContent=upFiles.length?`${upFiles.length} image${upFiles.length>1?'s':''} chosen. Tap to change.`:'Choose images';upgo.disabled=upFiles.length<2;ust.textContent=upFiles.length===1?'Add at least 2 pins.':''};
function loadImg(f){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=URL.createObjectURL(f)})}
function small(im,max){const r=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*r);c.height=Math.round(im.naturalHeight*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
function avg(im){const c=small(im,24),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let r=0,g=0,b=0,n=d.length/4;for(let k=0;k<d.length;k+=4){r+=d[k];g+=d[k+1];b+=d[k+2]}return '#'+[r,g,b].map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('')}
const hex=v=>/^#[0-9a-f]{6}$/i.test(v)?v:null;
upgo.onclick=async()=>{
 upgo.disabled=true;ust.textContent='Reading your pins...';
 const name=document.getElementById('upn').value.trim()||'My board';
 let ims=[];try{ims=await Promise.all(upFiles.map(loadImg))}catch(e){ust.textContent='One of those images could not be opened. Try different ones.';upgo.disabled=false;return}
 const n=ims.length,blobs=await Promise.all(ims.map(im=>new Promise(r=>small(im,640).toBlob(r,'image/jpeg',.8))));
 let ai=null,sample=null;try{sample=sampleP?await sampleP:null}catch(e){}
 if(sample){try{const lim=await sample.limits();if(lim&&lim.images){
  ai=await sample.json(`You are tagging a Pinterest board called "${name}" for a product demo. You get ${n} images, one pin each, in order. Return only JSON:
{"noun":"short word for what the board is for, like kitchen, apartment, closet, trip, wedding","where":"phrase for owning it, like 'in your kitchen' or 'in your closet'","style":[4 short style words],"palette":[5 hex colors pulled from the pins],"stand":"one short headline about what stands out, like '5 of 9 pins are lamps'","standSub":"one short sentence on why that matters","groups":[2 to 4 short names for sections of a plan],"planH":"step title starting with 'One tap: '","planText":"one or two plain sentences on how the board becomes a plan","voteText":"one plain sentence on who would vote on this board and why","pins":[{"n":"short specific name, under 6 words","t":"one-word item type","g":index into groups,"st":"the store or brand if the image shows one, otherwise 'Find similar'","sim":[3 objects {"q":"a short search phrase for a similar item someone could buy, under 6 words","why":"under 8 words on what matches, like 'same green kilim pattern'"}]} one per image in order]}
Plain words, no em dashes.`,{images:blobs,modelTier:'default'})}}catch(e){ai=null;if(e&&e.code==='not_granted')ust.textContent='Tagging was not allowed, so the pins are labeled by hand.'}}
 const g=ai&&Array.isArray(ai.groups)&&ai.groups.length?ai.groups.slice(0,4).map(esc):['Plan'];
 const P=ims.map((im,k)=>{const a=ai&&ai.pins&&ai.pins[k]||{},gi=Number.isInteger(a.g)&&a.g>=0&&a.g<g.length?a.g:k%g.length;return {n:esc(a.n||'Pin '+(k+1)),t:esc(a.t||'Pin'),src:URL.createObjectURL(upFiles[k]),img:1,h:Math.max(150,Math.min(330,Math.round(220*im.naturalHeight/im.naturalWidth))),have:0,st:esc(a.st||'Find similar'),unl:true,sim:Array.isArray(a.sim)?a.sim.slice(0,3).map(x=>typeof x==='string'?{q:x}:x).filter(x=>x&&x.q).map(x=>({q:String(x.q).slice(0,50),why:x.why?String(x.why).slice(0,60):''})):null,g:gi,vt:0}});
 const pal=(ai&&Array.isArray(ai.palette)?ai.palette.map(hex).filter(Boolean):[]);while(pal.length<5&&pal.length<ims.length)pal.push(avg(ims[pal.length]));
 DATA.Y={mine:1,title:esc(name),sub:`Your board · ${n} pins`,url:'#',noun:esc(ai&&ai.noun||'board'),where:esc(ai&&ai.where||'in what you own'),style:(ai&&Array.isArray(ai.style)?ai.style.slice(0,4).map(esc):['Your style']),palette:pal.slice(0,5),stand:esc(ai&&ai.stand||`${n} pins, no next step yet`),standSub:esc(ai&&ai.standSub||'Every pin is saved. None is planned.'),groups:g,span:g.map(()=>1),gsub:g.map(()=>''),friends:'Friends',blend:{friend:'a friend',both:(ai&&Array.isArray(ai.style)?ai.style.slice(0,2).map(esc):['Your style']),me:[],them:[],mid:'Invite a friend',midSub:'Their board blends with yours here.'},planH:esc(ai&&ai.planH||'One tap: make it a plan'),planText:esc(ai&&ai.planText||'The board sorts your pins into sections, so you can start with one decision instead of all of them.'),voteText:esc(ai&&ai.voteText||'Send the board to the friends it is for. They upvote, and the favorite in each section rises to the top.'),P};
 if(!ai&&!ust.textContent)ust.textContent='';
 upEl.classList.remove('on');upgo.disabled=false;setU('Y');go(1);
};
const inv=document.getElementById('inv');
function openInv(){const u=DATA[U],f=fname(u);document.getElementById('invp').textContent=`${f} adds their own ${u.noun==='apartment'?'apartment':u.noun==='wardrobe'?'trip':''} board. Pinpoint blends the two.`.replace('  ',' ');document.getElementById('invw').innerHTML=`<span><i>${f[0]}</i>${f}</span>`;document.getElementById('invm').textContent=u.noun==='apartment'?'Blend our apartment boards? We have 6 rugs to pick from 😅':u.noun==='wardrobe'?'Blend our trip boards so we can plan outfits together?':'Blend boards with me on Pinpoint?';inv.classList.add('on')}
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2600)}
body.addEventListener('click',e=>{const b=e.target.closest('.invb');if(!b)return;if(b.classList.contains('ovb')){INV[U]=2;toast('Found where your taste lines up');render();scrollRow('rOv')}else openInv()});
document.getElementById('invx').onclick=()=>inv.classList.remove('on');inv.addEventListener('click',e=>{if(e.target===inv)inv.classList.remove('on')});
document.getElementById('invc').onclick=e=>{try{navigator.clipboard.writeText(location.href.split('#')[0])}catch(x){}e.target.textContent='Link copied'};
document.getElementById('invs').onclick=()=>{inv.classList.remove('on');document.getElementById('invc').textContent='Copy link';const u=DATA[U];if(u.mine){toast('Invite sent. Their pins will show up here.');return}toast('Sent. Waiting for '+fname(u)+'...');setTimeout(()=>{INV[U]=1;scrollRow('rThem');toast(`${fname(u)} joined and added ${u.P.filter(p=>p.o==='them').length} pins`);render()},1400)};
addEventListener('keydown',e=>{if(e.key==='Escape')inv.classList.remove('on')});
const next=()=>go(i===S.length-1?0:i+1),prev=()=>{if(i>0)go(i-1)};
document.getElementById('next').onclick=next;document.getElementById('prev').onclick=prev;
addEventListener('keydown',e=>{if(e.key==='Escape'&&rv.classList.contains('on')){closeR();return}if(rv.classList.contains('on'))return;if(e.key==='ArrowRight'){e.preventDefault();next()}if(e.key==='ArrowLeft'){e.preventDefault();prev()}});
addEventListener('resize',render);
build();render();
}
