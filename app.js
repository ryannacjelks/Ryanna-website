const data={"twitch":{"n":"01 / TWITCH DESIGN CHALLENGE · SEPT—OCT 2026","title":"Community Climb","intro":"Reimagining the mobile Hype Train experience.","body":"UX/UI Design Team Member · Won the Twitch Design Challenge as part of a four-person team.","list":["Identified UX gaps in the mobile Hype Train experience.","Developed a Figma prototype featuring streamer challenges, community-created rewards, and scheduled events."],"note":"The case-study images are original interface screens rendered from my Figma PDF export. The homepage and All Work preview illustration uses an AI-generated composition based on my Figma screens. View the original design in Figma or download the export below.","resourcesHtml":"<div class=\"hero-actions\"><a class=\"hero-action secondary\" href=\"P2T5_Twitch.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View presentation (PDF) ↗</a><a class=\"hero-action secondary\" href=\"https://www.figma.com/design/7Qe9ejnNKz1l40ceNkne9L/Community-Climb-%E2%80%93-Mobile?node-id=109-1117\" target=\"_blank\" rel=\"noopener noreferrer\">View in Figma ↗</a><a class=\"hero-action secondary\" href=\"community-climb-figma.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View Figma export (PDF)</a></div>"},"meta":{"n":"02 / META DESIGN CHALLENGE · AUG—SEPT 2026","title":"Where Plans Go to Die?","intro":"Helping group plans become shared experiences.","body":"Collaborated with a four-person team to explore group event planning and communication.","list":["Conducted user interviews and competitive analysis to identify barriers in group event planning and communication.","Designed a Figma prototype integrating event planning into messaging apps to encourage individual RSVPs."],"note":"The case-study images are original interface screens rendered from my Figma PDF export. The homepage and All Work preview illustration uses an AI-generated composition based on my Figma screens. View the original design in Figma or download the Figma export.","resourcesHtml":"<div class=\"hero-actions\"><a class=\"hero-action secondary\" href=\"P1T5_Meta.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View presentation (PDF) ↗</a><a class=\"hero-action secondary\" href=\"https://www.figma.com/design/QZKko7KMSvq2iVDj4BPtyV/P1T5_Figma?node-id=0-1\" target=\"_blank\" rel=\"noopener noreferrer\">View in Figma ↗</a><a class=\"hero-action secondary\" href=\"meta-figma-export.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View Figma export (PDF)</a></div>","roles":["Project Facilitator","Member of Company Interview Team","UX/UI Design Team Member"]},"unity":{"n":"03 / ACADEMIC PROJECT · AUG—NOV 2024","title":"Unity Hub","intro":"A campus is better when everyone belongs.","body":"Human-Computer Interaction Design and Programming · An inclusivity-focused mobile app prototype for Indiana University’s campus.","list":["Led a four-person team, using Figma for wireframing and UX mockups.","Managed the project timeline, meeting all deliverables on schedule and improving team efficiency by 25%."],"note":"The preview shows original Unity Hub Figma screens, including sample profile and event content from the prototype.","resourcesHtml":"<div class=\"hero-actions\"><a class=\"hero-action secondary\" href=\"Thesis%20defense%20(1).pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View presentation (PDF) ↗</a><a class=\"hero-action secondary\" href=\"https://www.figma.com/proto/6doU12S7g3Ypni5o19aboa/Unity-Hub-Wireframes?node-id=358-871&amp;page-id=0%3A1&amp;starting-point-node-id=358%3A871\" target=\"_blank\" rel=\"noopener noreferrer\">Try Figma prototype ↗</a></div>"},"accenture":{"n":"04 / FORAGE JOB SIMULATION · DEC 2024","title":"Accenture North America","intro":"Adding and refining a platform feature","body":"Completed a real-world product design simulation focused on a client’s platform.","list":["Added a new feature and iterated on existing design screens for a client’s platform.","Articulated design rationale and improvements made to enhance the user experience, developing clear communication skills."],"note":"A Forage learning simulation, not employment at Accenture. The illustration represents the design process, not original client screens.","resourcesHtml":""},"sony":{"n":"SONY PLAYSTATION DESIGN CHALLENGE · DECEMBER 2026","title":"PlayStation Connections","intro":"Helping promising gaming encounters become familiar connections.","body":"UX/UI Design Team Member in a four-person team. Focus: presentation and user research.","list":["Organized deliverables and a project calendar to keep the team working toward deadlines.","Organized the presentation slide deck and contributed to user research."],"note":"A student design-challenge concept, not a shipped PlayStation feature. Crowns and Rings images are rendered from the supplied Figma export; Familiar Faces is shown from the team presentation. The team used AI to help summarize interview transcripts and identify common themes, as disclosed in the presentation.","resourcesHtml":"<div class=\"hero-actions\"><a class=\"hero-action secondary\" href=\"playstation-presentation-part-1.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View presentation · Part 1 (PDF)</a><a class=\"hero-action secondary\" href=\"playstation-presentation-part-2.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View presentation · Part 2 (PDF)</a><a class=\"hero-action secondary\" href=\"playstation-presentation-appendix.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Research appendix (PDF)</a><a class=\"hero-action secondary\" href=\"playstation-connections-figma.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View Figma export (PDF)</a></div>"}};const dialog=document.querySelector('#detail'),content=document.querySelector('#detailcontent');let projectOpener=null;
const projectIcons={"twitch":"<span class=\"project-dialog-icon icon-twitch\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\"><path d=\"m3 19 6-10 4 6 3-5 5 9H3Z\"/><path d=\"m13 3-3 5h4l-3 5\"/></svg></span>","meta":"<span class=\"project-dialog-icon icon-meta\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\"><path d=\"M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 3v-3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z\"/><path d=\"m8 11 3 3 5-6\"/></svg></span>","unity":"<span class=\"project-dialog-icon icon-unity\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\"><circle cx=\"12\" cy=\"7\" r=\"3\"/><path d=\"M6 21v-3a6 6 0 0 1 12 0v3M4 6a3 3 0 0 0 0 6M20 6a3 3 0 0 1 0 6M2 20v-2a5 5 0 0 1 3-4M22 20v-2a5 5 0 0 0-3-4\"/></svg></span>","accenture":"<span class=\"project-dialog-icon icon-accenture\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" focusable=\"false\"><path d=\"m15 4 5 5M4 20l4-1L21 6a2 2 0 0 0-3-3L5 16l-1 4Z\"/><path d=\"M12 21h9\"/></svg></span>"};

const caseStudies={"twitch":{"subtitle":"Shared goals and rewards for Twitch communities","facts":[["Role","UX/UI Design Team Member"],["Team","Four people"],["Timeline","September–October 2026"],["Deliverable","Figma prototype"]],"challenge":"Our challenge was to reimagine Twitch’s mobile Hype Train experience. We identified UX gaps and developed Community Climb: a shared countdown in which community support unlocks streamer challenges and rewards.","contribution":"As a UX/UI design team member, I helped identify gaps in the mobile experience and develop the Figma prototype. The team’s concept brought together streamer challenges, community-created rewards, and scheduled events.","decisions":[["Make the shared goal visible","The live-stream view places a Community Climb card alongside the stream. A shared progress bar and countdown communicate what the community is working toward without requiring a separate destination."],["Connect support to progress","The support sheet brings subscriptions, gifted subscriptions, and Bits into the same goal. It shows the contribution options and progress together, making the relationship between an action and the shared target visible."],["Make the payoff explicit","An unlocked-goal state announces the streamer challenge and the reward. The sequence connects participation to something viewers can see happen on stream."]],"flow":["Climb goes live","Viewers support the shared goal","A challenge and reward unlock"],"outcome":"Our four-person team won the Twitch Design Challenge. The project resulted in a Figma prototype; the challenge win is the confirmed outcome, rather than evidence of a shipped feature or measured engagement gains.","next":"A next testing round would ask viewers to explain the goal, choose a contribution, and identify what unlocks. I would check comprehension of the countdown and reward rules, then refine any confusing labels or states.","visual":"twitch","caption":"Live climb, support sheet, and unlocked-goal state, rendered directly from the original Figma PDF."},"meta":{"subtitle":"Event planning inside group messaging","facts":[["Roles","Facilitator · Company Interview Team · UX/UI Design"],["Team","Four people"],["Timeline","August–September 2026"],["Deliverable","Research and Figma prototype"]],"challenge":"Group conversations can leave plans without a clear next action. Our project explored barriers in group event planning and communication, then brought event creation and individual RSVPs into a messaging experience.","contribution":"I served as Project Facilitator, Member of Company Interview Team, and UX/UI Design Team Member. My contributions included user interviews, competitive analysis, and collaborating on the Figma prototype with a four-person team.","decisions":[["Give the plan a concrete shape","An event form gathers the title, date, time, location, and description. These details give participants a specific proposal to respond to within the messaging experience."],["Ask individuals before the group","The “Ask a few people first” step lets an organizer select people and send individual messages before sharing the plan with the group. This is a distinct step between creating an event and posting it to the conversation."],["Keep commitments close to the conversation","The group-chat event view combines event details with individual accept and decline actions and a participant view. The design makes the response to the plan explicit."]],"flow":["Create the event","Ask individuals first","Share in the group chat","Collect individual RSVPs"],"outcome":"The team produced a Figma prototype integrating event planning into messaging. Interviews and competitive analysis informed the exploration; no participant counts, usability scores, or adoption results are claimed here.","next":"A next testing round would follow an organizer creating and sharing a plan, then a participant responding. I would examine whether the private-invitation step is understood and whether people can distinguish an invitation from a confirmed RSVP.","visual":"meta","caption":"Four original PDF-rendered screens show event creation, individual invitations, group sharing, and RSVPs."},"unity":{"subtitle":"Campus events, clubs, and connections in one app","facts":[["Role","Team Lead · HCI Design and Programming"],["Team","Four people"],["Timeline","August–November 2024"],["Deliverable","Figma wireframes and UX mockups"]],"challenge":"Unity Hub is an inclusivity-focused mobile app prototype for Indiana University’s campus. The design brings event discovery, campus locations, clubs, and social connections into one experience.","contribution":"I led a four-person team and used Figma for wireframing and UX mockups. I also managed the project timeline to keep deliverables on schedule.","decisions":[["Offer a clear starting point","The Home screen introduces nearby events and familiar categories such as Exercise, Movies, Art, and Food. These entry points give students different ways to begin exploring."],["Connect interests to campus places","Discover combines virtual bulletin boards for campus locations with recommended clubs, events, and friends. It presents several routes into campus participation."],["Keep personal plans together","The Profile screen brings liked events, upcoming events, and friends into one view. It connects discovering an activity with keeping track of what comes next."]],"flow":["Explore event categories","Discover campus opportunities","Review events and connections"],"outcome":"The team delivered an inclusivity-focused Figma prototype and met project deliverables on schedule. My resume reports a 25% improvement in team efficiency; this is a project-management result, not a measured increase in app usage or campus inclusion.","next":"A next testing round would ask students to find an event that fits an interest and locate it again from their profile. I would assess navigation clarity, event information, and accessibility before refining the prototype.","visual":"unity","caption":"Original Home, Discover, and Profile screens from the Unity Hub prototype."}};

caseStudies.sony={"subtitle":"Helping familiar players become meaningful gaming connections.","facts":[["Role","UX/UI Design Team Member"],["Team","Four people"],["Focus","Presentation and user research"],["Timeline","December 2026"]],"challenge":"Sony PlayStation’s Connected by Play challenge asked us to create opportunities for meaningful gaming connections to begin, grow, or continue. We focused on the moment after a positive encounter: how might players meet again and recognize one another without the pressure of an immediate friend request?","contribution":"I took the initiative to organize deliverables, create a project calendar, and organize the presentation slide deck so our four-person team could work toward deadlines. As a UX/UI Design Team Member, I also contributed to user research and helped communicate the relationship between the research and our proposed experience.","research":"Our team interviewed 12 young adults who considered themselves gamers. The presentation identifies two barriers: a lack of recognition across encounters and fear of rejection when taking the first social step. Some players missed recurring lobbies where names became familiar; others wanted to express interest in playing again without immediately committing to a friendship. These findings shaped a lower-pressure path from encounter to recognition to connection.","decisions":[["Crowns: express interest in meeting again","Players can temporarily crown someone from their profile, regardless of friendship status. When both players crown one another, the concept proposes increasing their chances of matching with or against each other. The mutual signal gives both players agency; it is not a guaranteed rematch and would require cooperation with game developers."],["Familiar Faces: make repeat encounters recognizable","A notification tells players when they enter a game with someone they have played with or against before. It responds to players’ memories of consistent lobbies, where recognition could lead to friendships, friendly rivalries, or a stronger sense of community."],["Rings: make social openness easier to read","A ring around the status icon signals a player’s preference about making new friends. Players change it in Online Status, alongside their online presence settings. It gives others context before sending a friend request while leaving the choice to connect with the player."]],"flow":["Enjoy a match","Crown a player you would like to meet again","Recognize a Familiar Face","Check their Ring before reaching out"],"caption":"Original Crowns and Rings prototype screens from the Figma PDF, plus the Familiar Faces feature slide from the presentation.","outcome":"The team developed PlayStation Connections as a three-feature design concept with prototype screens and a research-backed presentation. These are proposed interactions, not validated improvements in friendships or engagement. Matchmaking support would depend on game developers; players may also ignore status preferences or find repeated crowning burdensome.","next":"I would test whether players understand that Crowns are mutual and temporary, notice Familiar Faces without feeling interrupted, and interpret Rings without relying on color alone. Proposed measures include mutual crown rate, repeat encounters, status adoption, friend-request acceptance, social pressure, and unwanted interactions. These measures are future evaluation criteria, not reported results."};
projectIcons.sony='<span class="project-dialog-icon icon-sony" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 7h10c3 0 5 11 2 12-2 1-3-4-5-4h-4c-2 0-3 5-5 4C2 18 4 7 7 7Z"/><path d="M7 10v4m-2-2h4"/><circle cx="16" cy="10" r=".6"/><circle cx="18" cy="13" r=".6"/></svg></span>';
const originalScreens={
 sony:[{"src":"images/sony-crowns.webp","title":"PlayStation — Crowns on a player profile","alt":"Crowns on a player profile. Original Figma prototype screen.","page":7,"source":"P3T2_PlaystationDesign.pdf","width":1600,"height":900},{"src":"images/sony-familiar-faces.webp","title":"PlayStation — Familiar Faces recognition notification","alt":"Familiar Faces recognition notification. Original feature presentation slide.","page":25,"source":"P3T2_SonyPS.pdf","width":1600,"height":900},{"src":"images/sony-rings.webp","title":"PlayStation — Rings in Online Status","alt":"Rings in Online Status. Original Figma prototype screen.","page":6,"source":"P3T2_PlaystationDesign.pdf","width":1354,"height":1421}],
 meta:[{"src":"images/meta-figma-create-event.webp","title":"Meta — Create the event","alt":"Create the event. Original interface rendered from page 10 of the Meta Figma PDF.","page":10,"width":786,"height":1704},{"src":"images/meta-figma-ask-individuals.webp","title":"Meta — Ask individuals first","alt":"Ask individuals first. Original interface rendered from page 11 of the Meta Figma PDF.","page":11,"width":786,"height":1704},{"src":"images/meta-figma-group-chat.webp","title":"Meta — Share in the group chat","alt":"Share in the group chat. Original interface rendered from page 15 of the Meta Figma PDF.","page":15,"width":786,"height":1704},{"src":"images/meta-figma-rsvps.webp","title":"Meta — Collect individual RSVPs","alt":"Collect individual RSVPs. Original interface rendered from page 17 of the Meta Figma PDF.","page":17,"width":786,"height":1704}],
 twitch:[{"src":"images/twitch-figma-live.webp","title":"Twitch — The climb goes live","alt":"The climb goes live. Original interface rendered from page 21 of the Community Climb Figma PDF.","page":21},{"src":"images/twitch-figma-support.webp","title":"Twitch — Support the climb","alt":"Support the climb. Original interface rendered from page 23 of the Community Climb Figma PDF.","page":23},{"src":"images/twitch-figma-unlocked.webp","title":"Twitch — Goal unlocked","alt":"Goal unlocked. Original interface rendered from page 25 of the Community Climb Figma PDF.","page":25}],
 unity:[
 {src:'images/unity-hub-home.webp',title:'Unity Hub — Home',alt:'Original Unity Hub Home screen with nearby events and Exercise, Movies, Art, and Food categories.'},
 {src:'images/unity-hub-discover.webp',title:'Unity Hub — Discover',alt:'Original Unity Hub Discover screen with campus bulletin boards, clubs, events, and friends.'},
 {src:'images/unity-hub-profile.webp',title:'Unity Hub — Profile',alt:'Original Unity Hub sample Profile screen with liked events, upcoming events, and friends.'}
 ]
};
function renderOriginalScreens(id){
 const screens=originalScreens[id];
 if(!screens)return '';
 return '<section class="case-section original-screens"><h3>Inspect the original screens</h3><p>'+((id==='twitch'||id==='meta')?'The preview screens, rendered directly from the Figma PDF. Open a screen and zoom in to inspect the details.':'Open a screen to enlarge it, zoom in, and inspect the interface details.')+'</p><div class="screen-grid">'+screens.map((screen,index)=>'<button type="button" class="screen-thumb" data-screen-project="'+id+'" data-screen-index="'+index+'" aria-haspopup="dialog" aria-label="Enlarge '+screen.title+'"><img src="'+screen.src+'" alt="'+screen.alt+'" loading="lazy"><span>'+screen.title+'</span><small>Enlarge screen</small></button>').join('')+'</div></section>';
}

function caseStudyVisual(id){
 if(id==='sony'){
  return '<figure class="case-pdf-preview case-pdf-sony"><div class="case-pdf-phones">'+originalScreens.sony.map((screen,index)=>'<button type="button" data-screen-project="sony" data-screen-index="'+index+'" aria-haspopup="dialog" aria-label="Enlarge '+screen.title+'"><img src="'+screen.src+'" alt="'+screen.alt+'" width="'+screen.width+'" height="'+screen.height+'"><span>'+screen.title.replace('PlayStation — ','')+'</span></button>').join('')+'</div><figcaption>Original prototype visuals · Select a feature to inspect</figcaption></figure>';
 }

  if(id==='twitch'||id==='meta'){
    const isMeta=id==='meta',prefix=isMeta?'Meta — ':'Twitch — ';
    return '<figure class="case-pdf-preview'+(isMeta?' case-pdf-meta':'')+'"><div class="case-pdf-phones">'+originalScreens[id].map((screen,index)=>{
      return '<button type="button" data-screen-project="'+id+'" data-screen-index="'+index+'" aria-haspopup="dialog" aria-label="Enlarge '+screen.title+'"><img src="'+screen.src+'" alt="'+screen.alt+'" width="'+(isMeta?786:780)+'" height="'+(isMeta?1704:1688)+'"><span>'+screen.title.replace(prefix,'')+'</span></button>';
    }).join('')+'</div><figcaption>Original Figma screens · Rendered from the '+(isMeta?'Meta':'Community Climb')+' PDF · Select a screen to enlarge</figcaption></figure>';
  }

  const preview=document.querySelector('.'+(id==='unity'?'unity':id)+'-showcase');
  return preview ? '<div class="case-visual">'+preview.outerHTML+'</div>' : '';
}
function renderCaseStudy(id,p){
  const s=caseStudies[id];
  return '<article class="case-study"><p class="case-subtitle">'+s.subtitle+'</p><dl class="case-facts">'+s.facts.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>'+
  '<section class="case-section"><h3>The challenge</h3><p>'+s.challenge+'</p></section>'+
  '<section class="case-section"><h3>My contribution</h3><p>'+s.contribution+'</p></section>'+
  (p.roles?'<ul class="project-roles">'+p.roles.map(role=>'<li><span class="role-star" aria-hidden="true">✦</span>'+role+'</li>').join('')+'</ul>':'')+
  (s.research?'<section class="case-section"><h3>What we learned</h3><p>'+s.research+'</p></section>':'')+
  caseStudyVisual(id)+'<p class="case-caption">'+s.caption+'</p>'+renderOriginalScreens(id)+
  '<section class="case-section"><h3>The design, step by step</h3><p class="case-context">A walkthrough of the prototype and the purpose of each design choice.</p><ol class="case-decisions">'+s.decisions.map(([title,body])=>'<li><h4>'+title+'</h4><p>'+body+'</p></li>').join('')+'</ol></section>'+
  '<section class="case-section"><h3>The user flow</h3><ol class="case-flow">'+s.flow.map(step=>'<li>'+step+'</li>').join('')+'</ol></section>'+
  '<section class="case-section case-outcome"><h3>Outcome</h3><p>'+s.outcome+'</p></section>'+
  '<section class="case-section"><h3>What I would test next</h3><p class="case-context">Proposed next steps</p><p>'+s.next+'</p></section>'+
  '<section class="case-section"><h3>Explore the source work</h3>'+p.resourcesHtml+'<p class="disclosure">'+p.note+'</p></section></article>';
}

function openProject(id,opener){
  const p=data[id];if(!p)return;
  projectOpener=opener||document.activeElement;
  dialog.dataset.project=id;
  const projectIcon=document.body.classList.contains("work-page") ? projectIcons[id] || "" : "";
  dialog.classList.toggle("has-case-study",Boolean(caseStudies[id]));
  content.innerHTML=caseStudies[id] ? `<div class="meta">${p.n}</div>${projectIcon ? `<div class="project-dialog-heading">${projectIcon}<h2 id="project-title">${p.title}</h2></div>` : `<h2 id="project-title">${p.title}</h2>`}${renderCaseStudy(id,p)}` : `<div class="meta">${p.n}</div>${projectIcon ? `<div class="project-dialog-heading">${projectIcon}<h2 id="project-title">${p.title}</h2></div>` : `<h2 id="project-title">${p.title}</h2>`}<p><strong>${p.intro}</strong></p>${p.roles ? `<div class="project-role-block"><p class="project-role-label">MY ROLES</p><ul class="project-roles">${p.roles.map(role=>`<li><span class="role-star" aria-hidden="true">✦</span>${role}</li>`).join("")}</ul></div>` : ""}<p>${p.body}</p><ul>${p.list.map(v=>`<li>${v}</li>`).join('')}</ul>${p.resourcesHtml || ""}<p class="disclosure">${p.note}</p>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
document.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openProject(el.dataset.project,el)));
dialog.addEventListener('close',()=>{if(projectOpener?.isConnected)projectOpener.focus()});
document.querySelector('#close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});

window.openPortfolioProject=openProject;

/* Manual skills carousel: native touch scrolling, keyboard and button controls. */
const skillsCarousel=document.querySelector('.skills-carousel');
if(skillsCarousel){
  const track=skillsCarousel.querySelector('.skills-track');
  const slides=[...track.querySelectorAll('.skill-slide')];
  const dots=[...skillsCarousel.querySelectorAll('[data-skill-index]')];
  const status=skillsCarousel.querySelector('.skills-status');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let active=0,frame=0;
  function updateSkills(){
    active=slides.reduce((best,slide,i)=>Math.abs(slide.offsetLeft-track.scrollLeft)<Math.abs(slides[best].offsetLeft-track.scrollLeft)?i:best,0);
    dots.forEach((dot,i)=>{if(i===active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
    const message=String(active+1).padStart(2,'0')+' / 03 — '+slides[active].querySelector('h4').textContent;
    if(status.textContent!==message)status.textContent=message;
  }
  function showSkill(index){
    const next=(index+slides.length)%slides.length;
    track.scrollTo({left:slides[next].offsetLeft,behavior:reducedMotion.matches?'auto':'smooth'});
  }
  skillsCarousel.querySelectorAll('[data-skill-step]').forEach(button=>button.addEventListener('click',()=>showSkill(active+Number(button.dataset.skillStep))));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSkill(i)));
  track.addEventListener('keydown',event=>{
    const keys={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:slides.length-1};
    if(Object.hasOwn(keys,event.key)){event.preventDefault();showSkill(keys[event.key])}
  });
  track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(updateSkills)},{passive:true});
  new ResizeObserver(()=>{track.scrollTo({left:slides[active].offsetLeft,behavior:'instant'});updateSkills()}).observe(track);
  skillsCarousel.querySelector('.skills-arrows').hidden=false;
  skillsCarousel.querySelector('.skills-dots').hidden=false;
  updateSkills();
}

/* Scroll-stacking featured folders, with a persistent tab row. */
const folderStack=document.querySelector('.folder-stack');
if(folderStack){
  const buttons=[...folderStack.querySelectorAll('[data-folder]')];
  const panels=[...folderStack.querySelectorAll('article.folder')];
  const strip=folderStack.querySelector('.folder-tabs');
  function markFolder(id){
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.folder===id)));
    folderStack.dataset.activeFolder=id;
  }
  panels.forEach(panel=>{panel.hidden=false});
  function sizeFolders(){
    const tabHeight=strip.getBoundingClientRect().height;
    panels.forEach(panel=>panel.style.setProperty('--folder-stick',Math.min(tabHeight,window.innerHeight-panel.offsetHeight)+'px'));
    updateFolder();
  }
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const panel=document.getElementById('folder-'+button.dataset.folder);
    if(panel){
      let naturalTop=folderStack.getBoundingClientRect().top+window.scrollY;
      for(const previous of panels){if(previous===panel)break;naturalTop+=previous.offsetHeight+parseFloat(getComputedStyle(previous).marginBottom||0)}
      window.scrollTo({top:naturalTop,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  }));
  let frame=0;
  function updateFolder(){
    frame=0;let current=panels[0];
    const edge=strip.getBoundingClientRect().height+35;
    panels.forEach(panel=>{if(panel.getBoundingClientRect().top<=edge)current=panel});
    if(current)markFolder(current.id.replace('folder-',''));
  }
  window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(updateFolder)},{passive:true});
  window.addEventListener('resize',sizeFolders);
  const observer=new ResizeObserver(sizeFolders);panels.forEach(panel=>observer.observe(panel));
  sizeFolders();
}

/* Arrange individual idea cards; a click still opens the original project dialog. */
const ideaBoard=document.querySelector('#idea-board');
if(ideaBoard){
  let layer=3;
  const boardInstruction=ideaBoard.querySelector('#board-instruction');
  function updateBoardInstruction(){if(boardInstruction)boardInstruction.textContent=matchMedia('(pointer:coarse), (max-width:600px)').matches?'TAP A PROJECT TO OPEN':'DRAG TO ARRANGE · CLICK TO OPEN A PROJECT'}
  updateBoardInstruction();window.addEventListener('resize',updateBoardInstruction);
  const ideaCards=[...ideaBoard.querySelectorAll('.idea-card')];
  ideaCards.forEach(card=>{
    let drag=null,suppressClick=false,x=0,y=0;
    card.setAttribute('aria-describedby','board-instruction');
    card.addEventListener('pointerdown',event=>{
      if(!event.isPrimary||event.button!==0||event.pointerType==='touch'||matchMedia('(max-width:600px)').matches)return;
      suppressClick=false;
      drag={id:event.pointerId,startX:event.clientX,startY:event.clientY,x,y,moved:false};
      card.style.zIndex=String(++layer);
      card.setPointerCapture(event.pointerId);
    });
    card.addEventListener('pointermove',event=>{
      if(!drag||drag.id!==event.pointerId)return;
      const dx=event.clientX-drag.startX,dy=event.clientY-drag.startY;
      if(Math.hypot(dx,dy)>7)drag.moved=true;
      if(!drag.moved)return;
      card.classList.add('is-dragging');
      x=Math.max(10-card.offsetLeft,Math.min(ideaBoard.clientWidth-card.offsetWidth-card.offsetLeft-10,drag.x+dx));
      y=Math.max(42-card.offsetTop,Math.min(ideaBoard.clientHeight-card.offsetHeight-card.offsetTop-40,drag.y+dy));
      card.style.translate=x+'px '+y+'px';
    });
    function endDrag(event){
      if(!drag||drag.id!==event.pointerId)return;
      suppressClick=drag.moved;
      drag=null;card.classList.remove('is-dragging');
      if(card.hasPointerCapture(event.pointerId))card.releasePointerCapture(event.pointerId);
    }
    card.addEventListener('pointerup',endDrag);
    card.addEventListener('pointercancel',endDrag);
    card.addEventListener('lostpointercapture',()=>{if(drag){suppressClick=drag.moved;drag=null;card.classList.remove('is-dragging')}});
    card.addEventListener('click',event=>{
      if(event.detail!==0&&suppressClick){event.preventDefault();event.stopImmediatePropagation();suppressClick=false}
    },true);
    window.addEventListener('resize',()=>{x=0;y=0;drag=null;suppressClick=false;card.style.translate='0px 0px';card.classList.remove('is-dragging')});
  });
}

/* Contact options work without an installed mail handler. */
const copyEmail=document.querySelector('#copy-email');
if(copyEmail){
  const address=document.querySelector('#contact-email');
  const status=document.querySelector('#email-status');
  copyEmail.hidden=false;
  copyEmail.addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(address.value);
      status.textContent='Email address copied.';
    }catch{
      address.focus();address.select();
      status.textContent='Select and copy the email address above.';
    }
  });
}

/* Original screenshot viewer: independent modal, keyboard access, and scrollable zoom. */
const screenViewer=document.createElement('dialog');
screenViewer.className='screen-viewer';
screenViewer.setAttribute('aria-labelledby','screen-viewer-title');
screenViewer.innerHTML='<div class="screen-viewer-bar"><h2 id="screen-viewer-title"></h2><button type="button" data-screen-close aria-label="Close enlarged screen">Close</button></div><div class="screen-viewer-controls"><button type="button" data-screen-prev>Previous</button><button type="button" data-screen-next>Next</button><button type="button" data-screen-zoom="-1" aria-label="Zoom out">−</button><button type="button" data-screen-zoom="1" aria-label="Zoom in">+</button><button type="button" data-screen-fit>Fit screen</button><a data-screen-source target="_blank" rel="noopener">Open original image</a></div><p class="screen-viewer-status" role="status" aria-live="polite"></p><div class="screen-viewport" tabindex="0" aria-label="Enlarged screenshot. Scroll to inspect when zoomed."><img alt=""></div>';
document.body.append(screenViewer);
const screenImage=screenViewer.querySelector('img');
const screenViewport=screenViewer.querySelector('.screen-viewport');
let screenProject=null,screenIndex=0,screenOpener=null;
function fitOriginalScreen(){
 screenImage.style.width='';screenImage.style.maxWidth='100%';screenImage.style.maxHeight='calc(100dvh - 230px)';
 screenViewport.scrollTop=0;screenViewport.scrollLeft=0;
 screenViewer.querySelector('.screen-viewer-status').textContent=(screenIndex+1)+' of '+originalScreens[screenProject].length+' · Fit to screen';
}
function showOriginalScreen(project,index){
 const screens=originalScreens[project];if(!screens)return;
 screenProject=project;screenIndex=(index+screens.length)%screens.length;
 const screen=screens[screenIndex];
 screenViewer.querySelector('h2').textContent=screen.title;
 screenImage.alt=screen.alt;screenImage.src=screen.src;
 screenViewer.querySelector('[data-screen-source]').href=screen.src;
 if(!screenViewer.open)screenViewer.showModal();
 fitOriginalScreen();
}
content.addEventListener('click',event=>{
 const button=event.target.closest('[data-screen-project]');
 if(!button)return;
 screenOpener=button;showOriginalScreen(button.dataset.screenProject,Number(button.dataset.screenIndex));
});
screenViewer.querySelector('[data-screen-close]').addEventListener('click',()=>screenViewer.close());
screenViewer.querySelector('[data-screen-prev]').addEventListener('click',()=>showOriginalScreen(screenProject,screenIndex-1));
screenViewer.querySelector('[data-screen-next]').addEventListener('click',()=>showOriginalScreen(screenProject,screenIndex+1));
screenViewer.querySelector('[data-screen-fit]').addEventListener('click',fitOriginalScreen);
screenViewer.querySelectorAll('[data-screen-zoom]').forEach(button=>button.addEventListener('click',()=>{
 const factor=Number(button.dataset.screenZoom)>0?1.4:1/1.4;
 const width=Math.max(160,Math.min(4000,screenImage.getBoundingClientRect().width*factor));
 screenImage.style.maxWidth='none';screenImage.style.maxHeight='none';screenImage.style.width=width+'px';
 screenViewer.querySelector('.screen-viewer-status').textContent=(screenIndex+1)+' of '+originalScreens[screenProject].length+' · Zoomed view. Scroll to inspect.';
}));
screenViewer.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
  event.preventDefault();showOriginalScreen(screenProject,screenIndex+(event.key==='ArrowRight'?1:-1));
 }
});
screenViewer.addEventListener('close',()=>{if(screenOpener?.isConnected)screenOpener.focus()});
