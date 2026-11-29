/* Amreen Academy: deterministic, rule-based chatbot. No AI model, API or external service. */
(function(){
  "use strict";
  if(document.getElementById("aa-chat-panel")) return;

  const phone = "918123410118";
  const whatsapp = (message) => "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  const answers = [
    {keys:["enrol","enroll","admission","admissions","join","joining","register","registration","apply","application","book a seat"],reply:"To enquire about enrolment, contact the academy to confirm the current batch, availability, timings and registration process. The listed integrated 40-day program fee is ₹30,000, with three instalments available.",link:{label:"Enquire about enrolment on WhatsApp",url:whatsapp("Hello Amreen's Academy, I would like to enquire about enrolling in the 40-day program. Please share the current batch and registration details.")}},
    {keys:["fee","fees","price","pricing","cost","how much","payment","amount","₹","rupee"],reply:"The listed fee for the integrated 40-day Beauty & Makeup program is ₹30,000. Three instalments are available. Please WhatsApp the academy to confirm the instalment amounts and payment dates."},
    {keys:["40 day","40-day","duration","how long","days","length of course","course duration"],reply:"The featured Beauty & Makeup program runs for 40 days. Contact the academy to confirm the next batch dates, daily timings and current availability."},
    {keys:["installment","instalment","emi","split payment","pay in parts","three payments"],reply:"The ₹30,000 integrated program has a three-instalment payment option. The exact amounts and due dates should be confirmed directly with the academy."},
    {keys:["certificate","certification","certified","qualification"],reply:"The academy provides its course certificate after successful completion of the 40-day integrated program. The website does not claim external accreditation."},
    {keys:["makeup","make up","make-up","makeup artist","beauty course","courses","course","training","learn"],reply:"The academy features one integrated 40-day Beauty & Makeup program covering four learning areas: Professional Makeup Artistry, Skin & Aesthetics, Hair Styling and Bridal Artistry. The listed full fee is ₹30,000. Three instalments are available."},
    {keys:["bridal","bride","wedding makeup"],reply:"Bridal Artistry is one of the four learning areas included in the integrated 40-day Beauty & Makeup program. It covers bridal look planning, complexion and eye details, hair coordination and finishing."},
    {keys:["skin","aesthetic","facial","skincare"],reply:"Skin & Aesthetics is one of the four learning areas in the integrated 40-day program. The published topics include skin types and preparation, product and tool awareness, hygiene and client-care fundamentals."},
    {keys:["hair","hairstyle","hair style","styling"],reply:"Hair Styling is included in the integrated 40-day program. Published learning themes include preparation, sectioning, shape, structure, styling and finishing."},
    {keys:["mehendi","mehndi","henna"],reply:"The academy's public profile mentions mehendi along with makeup and beautician services. Please contact the academy directly to confirm current training or appointment availability."},
    {keys:["address","location","where","directions","map","reach","located"],reply:"Amreen's Academy is listed at #23, Bharath Nagar, Ashwath Nagar, 2nd Stage, Thanisandra Main Road, Bengaluru, Karnataka 560077. You can open directions in Google Maps.",link:{label:"Open Google Maps",url:"https://www.google.com/maps/search/?api=1&query=Amreens%20academy%20%26%20makeover%20studio&query_place_id=ChIJb3bteaUXrjsRIJOmc2EQrmY"}},
    {keys:["contact","phone","number","call","whatsapp","talk","speak","message"],reply:"You can call or WhatsApp Amreen's Academy at +91 81234 10118. The academy is also on Instagram at @amreenkhanum60.",link:{label:"Chat on WhatsApp",url:whatsapp("Hello Amreen's Academy, I have an enquiry.")}},
    {keys:["batch","batches","schedule","timing","timings","start date","start","when","next class","availability"],reply:"The website does not publish confirmed upcoming batch dates or class timings. Please WhatsApp the academy for the latest schedule and availability.",link:{label:"Ask about current batches",url:whatsapp("Hello, please share the latest batch dates, class timings and availability.")}},
    {keys:["syllabus","curriculum","topics","what will i learn","modules","subjects"],reply:"The integrated 40-day program covers Professional Makeup Artistry, Skin & Aesthetics, Hair Styling and Bridal Artistry. Contact the academy to request the detailed syllabus and kit requirements."},
    {keys:["beginner","beginner friendly","no experience","newbie","start from zero","eligibility","who can join"],reply:"The website describes the program for aspiring beauty professionals, but it does not publish formal eligibility requirements. Contact the academy to confirm whether the current batch is suitable for your experience level."},
    {keys:["online","online course","distance","remote"],reply:"The website does not confirm an online or distance-learning option. Please contact the academy to check the available learning format."},
    {keys:["job","placement","career","work","employment","salary"],reply:"The academy describes its training as career-focused, with practical learning and expert guidance. Specific job-placement guarantees or salary outcomes are not published, so please confirm directly with the academy."},
    {keys:["visit","studio","appointment","come","meet"],reply:"You can contact the academy to arrange a studio visit and confirm a suitable time before travelling.",link:{label:"Arrange a visit on WhatsApp",url:whatsapp("Hello, I would like to arrange a visit to Amreen's Academy. Please share available timings.")}},
    {keys:["service","services","salon","makeover","beautician","bridal service"],reply:"The academy's public profile mentions makeup, mehendi and beautician services. Please WhatsApp the academy to confirm which services and appointments are currently available."}
  ];

  const launcher = document.createElement("button");
  launcher.className = "aa-chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label","Chat with Amreen's Academy");
  launcher.setAttribute("aria-expanded","false");
  launcher.setAttribute("aria-controls","aa-chat-panel");
  launcher.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.5A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 9h8M8 13h5"/></svg><span class="aa-chat-launcher-label">Ask us</span>';

  const panel = document.createElement("section");
  panel.className = "aa-chat-panel";
  panel.id = "aa-chat-panel";
  panel.setAttribute("role","dialog");
  panel.setAttribute("aria-label","Amreen Academy chat assistant");
  panel.setAttribute("aria-modal","false");
  panel.innerHTML = '<div class="aa-chat-head"><div class="aa-chat-brand"><span class="aa-chat-mark" aria-hidden="true">A</span><div class="aa-chat-head-copy"><strong>Amreen\'s Academy</strong><span>Website assistant · Instant replies</span></div></div><button class="aa-chat-close" type="button" aria-label="Close chat">×</button></div><div class="aa-chat-messages" id="aa-chat-messages" aria-live="polite" aria-relevant="additions"></div><div class="aa-chat-quick" id="aa-chat-quick"><button class="aa-chat-chip" type="button">Courses</button><button class="aa-chat-chip" type="button">Course fees</button><button class="aa-chat-chip" type="button">Duration</button><button class="aa-chat-chip" type="button">Location</button><button class="aa-chat-chip" type="button">Admissions</button></div><form class="aa-chat-compose" id="aa-chat-form"><input class="aa-chat-input" id="aa-chat-input" type="text" maxlength="240" autocomplete="off" placeholder="Type your question..." aria-label="Type your question" required><button class="aa-chat-send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-7.5 18-3.8-7.7L2 9.5 21 3Z"/><path d="M9.7 13.3 21 3"/></svg></button></form><div class="aa-chat-foot">For confirmed details, <a class="aa-chat-wa" href="'+whatsapp("Hello Amreen's Academy, I have an enquiry.")+'" target="_blank" rel="noopener noreferrer">message the academy on WhatsApp</a>.</div>';

  document.body.appendChild(launcher);
  document.body.appendChild(panel);
  const messages = panel.querySelector("#aa-chat-messages");
  const input = panel.querySelector("#aa-chat-input");
  const form = panel.querySelector("#aa-chat-form");
  const quick = panel.querySelector("#aa-chat-quick");

  function addMessage(text, who, link){
    const item = document.createElement("div");
    item.className = "aa-chat-message " + who;
    item.textContent = text;
    if(link && link.url){
      const anchor = document.createElement("a");
      anchor.href = link.url; anchor.target = "_blank"; anchor.rel = "noopener noreferrer";
      anchor.textContent = link.label || "Open link";
      anchor.style.display = "block"; anchor.style.marginTop = "7px";
      item.appendChild(anchor);
    }
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
  }
  function normalize(value){
    return value.toLowerCase().replace(/[^a-z0-9₹\s-]/g," ").replace(/\s+/g," ").trim();
  }
  function answerFor(question){
    const q = normalize(question);
    let best = null, bestScore = 0;
    for(const item of answers){
      let score = 0;
      for(const raw of item.keys){
        const key = normalize(raw);
        if(key && q.includes(key)) score += key.includes(" ") ? 3 : 1;
      }
      if(score > bestScore){best=item;bestScore=score;}
    }
    if(best) return best;
    if(/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)){
      return {reply:"Hello! Welcome to Amreen's Academy. I can help with courses, fees, duration, certificates, location and enquiries. What would you like to know?"};
    }
    return {reply:"I don't have a verified answer for that yet. I don't want to give you incorrect information. Please WhatsApp the academy and the team can help you directly.",link:{label:"Ask the academy on WhatsApp",url:whatsapp("Hello Amreen's Academy, I have a question: "+question)}};
  }
  function send(text){
    const clean = text.trim();
    if(!clean) return;
    addMessage(clean,"user");
    const result = answerFor(clean);
    window.setTimeout(function(){addMessage(result.reply,"bot",result.link);},180);
  }
  function openChat(){
    panel.classList.add("is-open");
    launcher.setAttribute("aria-expanded","true");
    launcher.setAttribute("aria-label","Close Amreen Academy chat");
    input.focus();
  }
  function closeChat(){
    panel.classList.remove("is-open");
    launcher.setAttribute("aria-expanded","false");
    launcher.setAttribute("aria-label","Chat with Amreen's Academy");
    launcher.focus();
  }
  launcher.addEventListener("click",()=>panel.classList.contains("is-open")?closeChat():openChat());
  panel.querySelector(".aa-chat-close").addEventListener("click",closeChat);
  form.addEventListener("submit",function(event){event.preventDefault();const value=input.value;input.value="";send(value);});
  quick.addEventListener("click",function(event){
    const chip=event.target.closest("button");
    if(!chip) return;
    const value=chip.textContent==="Admissions"?"How can I enrol?":chip.textContent;
    send(value);
  });
  document.addEventListener("keydown",function(event){if(event.key==="Escape"&&panel.classList.contains("is-open"))closeChat();});
  addMessage("Hello! Welcome to Amreen's Academy. I can answer common questions about courses, fees, batches and contacting the academy. Choose a topic below or type your question.","bot");
})();