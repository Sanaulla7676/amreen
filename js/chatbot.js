/* Amreen Academy: deterministic, rule-based chatbot. No AI model, API or external service. */
(function(){
  "use strict";
  if(document.getElementById("aa-chat-panel")) return;

  const phone = "918123410118";
  const whatsapp = (message) => "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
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
  panel.innerHTML = '<div class="aa-chat-head"><div class="aa-chat-brand"><span class="aa-chat-mark" aria-hidden="true">A</span><div class="aa-chat-head-copy"><strong>Amreen\'s Academy</strong><span>Automated course assistant</span></div></div><button class="aa-chat-close" type="button" aria-label="Close chat">×</button></div><div class="aa-chat-messages" id="aa-chat-messages" aria-live="polite" aria-relevant="additions"></div><div class="aa-chat-quick" id="aa-chat-quick"><button class="aa-chat-chip" type="button">Courses</button><button class="aa-chat-chip" type="button">Course fees</button><button class="aa-chat-chip" type="button">Duration</button><button class="aa-chat-chip" type="button">Location</button><button class="aa-chat-chip" type="button">Admissions</button></div><form class="aa-chat-compose" id="aa-chat-form"><input class="aa-chat-input" id="aa-chat-input" type="text" maxlength="240" autocomplete="off" placeholder="Type your question..." aria-label="Type your question" required><button class="aa-chat-send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-7.5 18-3.8-7.7L2 9.5 21 3Z"/><path d="M9.7 13.3 21 3"/></svg></button></form><div class="aa-chat-foot">Need a person? <a class="aa-chat-wa" href="'+whatsapp("Hello Amreen's Academy, I have an enquiry.")+'" target="_blank" rel="noopener noreferrer">Message the academy on WhatsApp</a>.</div>';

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
  const maps = "https://www.google.com/maps/search/?api=1&query=Amreens%20academy%20%26%20makeover%20studio&query_place_id=ChIJb3bteaUXrjsRIJOmc2EQrmY";
  let lastTopic = "";
  const team = (reply, request) => ({
    reply, link: {label:"Ask on WhatsApp", url:whatsapp("Hello Amreen’s Academy! " + request)}
  });
  function answerFor(question) {
    const q = question.toLowerCase().replace(/[^a-z0-9₹]+/g," ").trim();
    const previous = lastTopic;
    lastTopic = "";
    const fee = /\b(fees?|costs?|price|pricing|amount|charges?|how much|payment|fee structure|rupees?|kitna|eshtu)\b|₹/.test(q);
    const times = /\b(batch(es)?|schedule|timings?|start date|when|weekends?|evenings?|sunday|daily|next class|availability|seats?|timetable)\b/.test(q);
    const duration = /\b(duration|how long|how many days|length|days)\b/.test(q);
    if (/^(hello|hi|hey|good morning|good evening|good afternoon)$/.test(q))
      return {reply:"Hi! Are you looking for course details or planning a visit?"};
    if (/^(thanks|thank you|thank u|ok|okay|great|bye)\b/.test(q) && q.split(" ").length <= 3)
      return {reply:"You’re welcome! I’m here if you have another question."};
    if (/\b(phone|call|number|whatsapp|human|person|staff|speak|contact|talk|counsellor)\b/.test(q))
      return team("Call +91 81234 10118 or message the team on WhatsApp.", "Could I speak to someone about the course?");
    if (/\b(address|location|directions?|map|located|where|reach)\b/.test(q))
      return {reply:"We’re at #23, Bharath Nagar, Ashwath Nagar, 2nd Stage, Thanisandra Main Road, Bengaluru 560077. Call ahead if you’d like to visit.",link:{label:"Get directions",url:maps}};
    if (/\b(visit|studio|come over)\b/.test(q))
      return team("What day works for you? The team can confirm a time before you travel.","I’d like to arrange a studio visit. When can I come?");
    if (/\b(kit|materials|brushes|products included|tools included|refund|discount|scholarship|online|remote|hostel|age|eligibility|beginner|beginners|no experience|placement|job|salary|accredited|government|mehendi|mehndi|henna|appointment|services?|makeover)\b/.test(q))
      return team("I can’t confirm that for the current batch. The studio team can check for you.",question);
    if (/\b(instal+ments?|emi|parts|split|monthly|pay later|pay in|due dates?)\b/.test(q) ||
        (previous==="fees" && /^(yes|yeah|sure|please|how|yes please|how many|tell me more|can i split it)$/.test(q))) {
      lastTopic="payments";
      return team("You can pay the ₹29,999 in three instalments. The team can confirm each amount and due date.","Can you share the three instalment amounts and due dates?");
    }
    if (previous==="payments" && /^(how much|how much each|each|when|dates|when is it due)$/.test(q))
      return team("I have the total fee, but not the breakdown. Ask the team for the payment schedule.","What are the amounts and deadlines for each instalment?");
    if (/\b(certificate|certification|certified)\b/.test(q))
      return {reply:"Yes, Amreen’s Academy issues a certificate when you successfully complete the 40-day course."};
    if ((times && !/when.*(pay|due)/.test(q)) || /\b(enrol+|enrol+ment|admissions?|register|join|joining|apply|book|registration|start)\b/.test(q))
      return team((fee ? "The full fee is ₹29,999. " : "")+"The course runs for 40 days. I don’t have live batch dates or seat counts. The team can confirm your preferred timing.","Could you share the next batch dates, timings and available seats? " + question);
    if (fee || /\b(pay|fees)\b/.test(q)) {
      lastTopic="fees";
      return {reply:"₹29,999 covers all four modules in the 40-day course. Would you like to know how instalments work?"};
    }
    if (previous==="fees" && /^no\b/.test(q)) return {reply:"Of course. What else would you like to know?"};
    if (duration) return {reply:"It runs for 40 days. For daily class hours, check with the team before you enrol."};
    if (/\b(only|alone|separate|separately)\b/.test(q))
      return {reply:"The four modules are offered together. One enrolment covers the full course for ₹29,999."};
    if (/\b(bridal|bride|wedding)\b/.test(q)) return {reply:"In bridal classes you plan a complete look, including eye makeup, hair and accessories.",link:{label:"Bridal topics",url:"bridal-artistry.html"}};
    if (/\b(skin|facials?|aesthetics|skincare)\b/.test(q)) return {reply:"You’ll cover skin preparation, hygiene, product choices and client care.",link:{label:"Skin care topics",url:"skin-aesthetics.html"}};
    if (/\b(hair|hairstyling|hairstyles?|styling)\b/.test(q)) return {reply:"You’ll practise sectioning, shaping and finishing hair for everyday and bridal looks.",link:{label:"Hair topics",url:"hair-styling.html"}};
    if (/\b(courses?|makeup|make up|beauty|training|learn|syllabus|topics|modules?|curriculum|classes|program|details)\b/.test(q))
      return {reply:"The 40-day course covers makeup, skin care, hair styling and bridal looks. Which one interests you?",link:{label:"See all modules",url:"courses.html"}};
    return team("I’m not sure about that one. You can ask me about fees, classes or directions, or message the team.",question);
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
  addMessage("Hi! I’m the academy’s automated assistant. What would you like to know about the course?","bot");
})();