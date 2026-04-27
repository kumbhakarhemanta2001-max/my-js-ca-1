 var qData = [
  { 
    q: "মালদ্বীপকে ভারত কত টাকার কারেন্সি সোয়াপ অনুমোদন করেছে?", 
    a: "₹30 বিলিয়ন", 
    opts: ["₹10 বিলিয়ন", "₹20 বিলিয়ন", "₹50 বিলিয়ন", "₹30 বিলিয়ন"] 
  },
  { 
    q: "কারেন্সি সোয়াপ চুক্তিটি কোন দুই দেশের মধ্যে?", 
    a: "India–Maldives", 
    opts: ["India–Sri Lanka", "India–Nepal", "India–Maldives", "India–Bangladesh"] 
  },
  { 
    q: "কারেন্সি সোয়াপের মূল উদ্দেশ্য কী?", 
    a: "অর্থনৈতিক স্থিতিশীলতা বৃদ্ধি", 
    opts: ["সামরিক সহযোগিতা", "অর্থনৈতিক স্থিতিশীলতা বৃদ্ধি", "শিক্ষা উন্নয়ন", "প্রযুক্তি বিনিময়"] 
  },
  { 
    q: "মার্কিন যুক্তরাষ্ট্র কোন পণ্যে অ্যান্টি-ডাম্পিং শুল্ক আরোপ করেছে?", 
    a: "Solar Cells ও Panels", 
    opts: ["Textile", "Steel", "Automobiles", "Solar Cells ও Panels"] 
  },
  { 
    q: "অ্যান্টি-ডাম্পিং শুল্কের মূল উদ্দেশ্য কী?", 
    a: "দেশীয় শিল্পকে সুরক্ষা দেওয়া", 
    opts: ["রপ্তানি বাড়ানো", "আমদানি বাড়ানো", "দেশীয় শিল্পকে সুরক্ষা দেওয়া", "কর কমানো"] 
  },
  { 
    q: "Census 2027-এর জন্য কী চালু করা হয়েছে?", 
    a: "টোল-ফ্রি হেল্পলাইন", 
    opts: ["মোবাইল অ্যাপ", "টোল-ফ্রি হেল্পলাইন", "নতুন ওয়েবসাইট", "SMS পরিষেবা"] 
  },
  { 
    q: "Census 2027 হেল্পলাইনের প্রধান উদ্দেশ্য কী?", 
    a: "জনগণকে সহায়তা প্রদান", 
    opts: ["জনগণকে সহায়তা প্রদান", "কর আদায়", "ভোটার তালিকা তৈরি", "শিক্ষা উন্নয়ন"] 
  },
  { 
    q: "দেশব্যাপী ল্যান্ড ম্যাপিং প্রকল্পটি কোন সংস্থা চালু করেছে?", 
    a: "ISRO", 
    opts: ["DRDO", "ISRO", "NASA", "NITI Aayog"] 
  },
  { 
    q: "ISRO-র ল্যান্ড ম্যাপিং প্রকল্পে কোন প্রযুক্তি ব্যবহার করা হয়?", 
    a: "Satellite data ও GIS", 
    opts: ["AI", "Blockchain", "Robotics", "Satellite data ও GIS"] 
  },
  { 
    q: "ভারতের বৈদেশিক মুদ্রার ভান্ডার কত হয়েছে?", 
    a: "$703.3 বিলিয়ন", 
    opts: ["$600 বিলিয়ন", "$650 বিলিয়ন", "$703.3 বিলিয়ন", "$750 বিলিয়ন"] 
  },
  { 
    q: "ভারতের Forex Reserve কে নিয়ন্ত্রণ করে?", 
    a: "RBI", 
    opts: ["SEBI", "RBI", "IMF", "World Bank"] 
  },
  { 
    q: "India–Uzbekistan যৌথ মহড়ার নাম কী?", 
    a: "Dustlik", 
    opts: ["Dustlik", "Malabar", "Yudh Abhyas", "Garuda"] 
  },
  { 
    q: "‘Dustlik’ মহড়ার এটি কততম সংস্করণ?", 
    a: "7th", 
    opts: ["5th", "6th", "7th", "8th"] 
  },
  { 
    q: "‘Dustlik’ মহড়া কোথায় অনুষ্ঠিত হয়েছে?", 
    a: "Uzbekistan", 
    opts: ["India", "Uzbekistan", "Kazakhstan", "Russia"] 
  },
  { 
    q: "নয়ডা আন্তর্জাতিক বিমানবন্দরের অন্তর্বর্তী CEO কে নিযুক্ত হয়েছেন?", 
    a: "Nitu Samra", 
    opts: ["Ritu Karidhal", "Sudha Murthy", "Kiran Mazumdar", "Nitu Samra"] 
  },
  { 
    q: "Guntur Municipal Corporation কোন ক্ষেত্রে পুরস্কার পেয়েছে?", 
    a: "নারী ক্ষমতায়ন", 
    opts: ["নারী ক্ষমতায়ন", "শিক্ষা", "পরিবেশ", "স্বাস্থ্য"] 
  },
  { 
    q: "Guntur Municipal Corporation কোথায় সম্মানিত হয়েছে?", 
    a: "Vienna", 
    opts: ["Paris", "London", "Berlin", "Vienna"] 
  },
  { 
    q: "IPL-এ 800 বাউন্ডারি করার রেকর্ড কে গড়েছেন?", 
    a: "Virat Kohli", 
    opts: ["Rohit Sharma", "MS Dhoni", "Virat Kohli", "KL Rahul"] 
  },
  { 
    q: "Virat Kohli কোন লিগে এই রেকর্ড করেছেন?", 
    a: "IPL", 
    opts: ["BBL", "IPL", "CPL", "PSL"] 
  },
  { 
    q: "800 বাউন্ডারি অর্জনের বিশেষত্ব কী?", 
    a: "IPL ইতিহাসে প্রথম খেলোয়াড়", 
    opts: ["IPL ইতিহাসে দ্বিতীয় খেলোয়াড়", "প্রথম ভারতীয়", "IPL ইতিহাসে প্রথম খেলোয়াড়", "সর্বোচ্চ স্কোর"] 
  }
];
var curQ = 0, userScore = 0, qTimer, secLeft = 15;

function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    if (curQ >= qData.length) { showResult(); return; }
    secLeft = 15;
    document.getElementById("timer-box").innerHTML = secLeft;
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + "/" + qData.length;
    document.getElementById("main-q-text").innerHTML = qData[curQ].q;
    
    var optsHtml = "";
    qData[curQ].opts.forEach(opt => {
        optsHtml += `<button class="opt-btn" onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });
    document.getElementById("main-opt-container").innerHTML = optsHtml;
    startTimer();
}

function startTimer() {
    clearInterval(qTimer);
    qTimer = setInterval(() => {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if (secLeft <= 0) { 
            clearInterval(qTimer);
            checkAnswer(null, ""); 
        }
    }, 1000);
}

function checkAnswer(btn, selected) {
    clearInterval(qTimer);
    var correct = qData[curQ].a.trim();
    var btns = document.getElementsByClassName("opt-btn");
    
    
    for (let b of btns) {
        b.disabled = true;
        if (b.innerText.trim() === correct) {
            b.classList.add("correct-ans");
        }
    }

    
    if (selected.trim() === correct) {
        userScore++;
        document.getElementById("score-val").innerText = userScore;
    } else if (btn) {
        btn.classList.add("wrong-ans");
    }

    curQ++;
    setTimeout(loadQuestion, 1500);
}

function showResult() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("result-area").style.display = "block";
    
    var finalScore = userScore;
    var totalQ = qData.length;
    var feedback = "";
    var color = "";

    
    if (finalScore === totalQ) {
        feedback = "Outstanding! 🌟";
        color = "#388e3c";
    } else if (finalScore >= totalQ * 0.8) {
        feedback = "Very Good! 👏";
        color = "#0d47a1";
    } else if (finalScore >= totalQ * 0.5) {
        feedback = "Good! 👍";
        color = "#f57c00";
    } else {
        feedback = "Need More Practice! 📚";
        color = "#d32f2f";
    }

    document.getElementById("res-score").innerHTML = `
        <div style="color: ${color}; font-weight: bold; margin-bottom: 10px;">${feedback}</div>
        <div style="font-size: 2.5rem;">${finalScore} / ${totalQ}</div>
    `;
}