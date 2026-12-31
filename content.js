/* All written content lives here for easy editing. The quiz is a playful
   client-side challenge, not an authentication or privacy mechanism. */
const STORY = {
  months: [
    ["January","A new year, the same favourite person."],
    ["February","Being silly with you is my favourite kind of happiness."],
    ["March","I could look at you like this forever, my Sullkutty."],
    ["April","Your shoulder will always be my favourite resting place."],
    ["May","Together in love, together in prayers."],
    ["June","May God bless our love and the future we dream of."],
    ["July","Wherever we go, I want us to walk together."],
    ["August","Two crazy people creating their own little world."],
    ["September","Praying for our happiness, success and togetherness."],
    ["October","Different personalities, one beautiful connection."],
    ["November","Among a thousand faces, my eyes will always search for yours."],
    ["December","Ending 2026 with the person I want beside me in every coming year."]
  ],
  littleThings: [
    ["Your smile","The very first thing I notice when I see you. That smile will always have a special place in my heart."],
    ["Your silly side","Even when I'm angry, your silly things can make me smile. How am I supposed to stay mad at you, Sullll?"],
    ["The way you feed me","It's such a little thing, but it makes me feel loved and cared for."],
    ["Our quiet time","Sleeping and talking with you — no fancy plans needed. Just being together makes it special."]
  ],
  letters: [
    ["You miss me","My Kunjikutty, if you miss me right now, remember the little things we do together — our conversations, sleeping and talking, your smile and those silly moments. Close your eyes for a second and imagine a hug from your Sha. We'll make more beautiful memories when we meet."],
    ["You feel lonely","Puni, some days can feel very quiet. You don't have to pretend everything is okay. It's okay to rest, to talk, or to take some time for yourself. I want you to feel loved and supported, even when we're not together."],
    ["We have a fight","Sullkutty, I know we can both get upset. Let's pause the argument when we need to, and return to it kindly when we're ready. I don't want a disagreement to make us forget the good things about us. Let's understand each other rather than trying to win."],
    ["You feel stressed","Take a little breath. You don't have to solve everything today. One task at a time, one day at a time. Whatever is making your day heavy, I hope you get a small moment of peace. Take care of yourself, Kunjikutty."],
    ["You doubt yourself","My Puni, your value isn't measured by a job title, salary or one result. You are allowed to learn and grow. Keep applying, learning and building. I believe in your efforts, even when the results take time."],
    ["You achieve something","That's my boy! I am so proud of you — not just because you achieved it, but because of the work that brought you there. Celebrate it properly, Sullkutty. Every small win matters."],
    ["You cannot sleep","Goodnight, my Kunjikutty. Let tomorrow's worries wait for tomorrow. Put your phone down, get comfortable and rest. I hope your mind feels calm and you wake up to a better day."],
    ["You need motivation","Start that little idea. Send that application. Learn that new thing. You don't need a perfect plan to take one thoughtful first step. I will be working on my dreams too. Let's keep growing, Puni."],
    ["You want to smile","Enna Kumaruu? Why such a serious face? Your Sha is still waiting for that surprise visit and an ice cream date. Even your silly things make me happy. Smile a little for me!"],
    ["You think about our future","I hope we get our parents' blessings, achieve our careers, travel together and one day build a peaceful home. There is no need to rush every dream. Let's work towards it with love, responsibility and patience."]
  ],
  coupons: [
    ["Unlimited hugs","For the days you need a little warmth from your Sha."],
    ["Homemade food","A favourite meal, made with love."],
    ["A special bike ride","Just us and a beautiful little journey."],
    ["Movie date","You get to choose the movie this time."],
    ["Ice cream date","Your Sha's favourite kind of happiness."],
    ["One special wish","A little wish, subject to your girl's approval, Kumaruu!"]
  ],
  questions: [
    {q:"What was the first gift I gave you?",opts:["Shirt","T-shirt","Watch","Wallet"],correct:0},
    {q:"What is my favourite way to spend time with you?",opts:["Sleeping and cuddling","Talking and going on bike rides","Sleeping and talking","Talking and watching movies"],correct:2},
    {q:"When I say “Nothing, I'm fine,” what does it actually mean?",opts:["I'm angry with you","I don't want to talk","I need some time alone","I'm not okay"],correct:3},
    {q:"What is the one thing you do that makes me smile even when I'm angry?",opts:["Doing silly things","Teasing me","Making funny faces","Talking to me in a cute voice"],correct:0},
    {q:"What is something I always ask you to do but you frequently forget?",opts:["Plan a surprise outing","Bring me a surprise gift","Give me a surprise visit","Take me on an unplanned bike ride"],correct:2},
    {q:"What is the cutest nickname I love hearing from you?",opts:["Sha","Chelow","Alu Kutty","Champa"],correct:0},
    {q:"Which food can instantly change my mood?",opts:["Ice cream","Chocolate","Juice","Chicken rice"],correct:0},
    {q:"What is the little habit of yours that I secretly love the most?",opts:["Sharing your food with me","Buying my favourite food","Asking whether I have eaten","Feeding me"],correct:3},
    {q:"What is the one thing I expect from you whenever we have an argument?",opts:["Leave the topic","Change the topic and make me laugh","Stop arguing and apologise","Stay quiet until I calm down"],correct:0},
    {q:"What is the one thing I notice first whenever I see you?",opts:["Your eyes","Your facial expression","Your smile","The way you look at me"],correct:2}
  ],
  deepLetter: {
    heading:"My deepest feelings",
    paragraphs:[
      "My dear Sullkutty,",
      "Looking back at 2026, I feel grateful for the friendship that slowly became our love. I love the little things: your smile, the way you feed me, the silly things you do and our simple moments of sleeping and talking. You don't have to plan something expensive or grand to make me happy. Sometimes just being with you is enough.",
      "I want 2027 to be a year where you finally start the things you've wanted to do. Find a good opportunity, learn, take calculated risks and pursue the business ideas that excite you. Even if something fails, I hope you don't give up on yourself. I want you to be successful, healthy, confident and genuinely happy.",
      "And I want to grow too. I want to move forward in software, become an entrepreneur and achieve the independence I dream of. I want us to cheer for each other, respect each other's ambitions and enjoy the little moments along the way.",
      "We have so many things ahead of us — careers, trips, savings, dreams and hopefully our marriage. I don't know exactly how everything will happen, but I hope we face the future with kindness, patience and courage.",
      "Happy New Year, my love. Thank you for being part of my story. Let's create a beautiful next chapter together."
    ]
  },
  futureLetter: {
    heading:"A little letter from our 2028",
    paragraphs:[
      "Imagine it's 2028, Kunjikutty.",
      "I hope we're reading this together, smiling at the memories we made back in 2026. I hope we've grown in our careers, become more financially stable, taken some meaningful steps towards our business dreams and made time for all the little things we love.",
      "Maybe we've explored Manali, Kashmir or Kerala. Maybe we have more photos to laugh at. Maybe we've received our parents' blessings and moved closer to our marriage dream.",
      "Whatever happens, I hope we can look back at the two people who wrote these dreams and feel proud of how patiently and lovingly they worked towards them."
    ]
  },
  husbandLetter: {
    heading:"To my future husband",
    paragraphs:[
      "My Puni,",
      "When I imagine our future, I think of a peaceful little home, shared responsibilities, good food, conversations after work and a relationship where both of us feel respected, loved and free to grow.",
      "I hope 2028 brings us closer to getting married with our parents' permission and blessings. I want my family to be happy and for our own future family to be full of love and peace.",
      "I want to see you become successful in your own way. I want to achieve my dreams too, and I want us to choose each other with understanding and joy — not just in the big celebrations, but in the ordinary days.",
      "Until then, let's keep working, believing, learning and creating memories. En Sullkutty, here's to the beautiful life we hope to build."
    ]
  }
};
