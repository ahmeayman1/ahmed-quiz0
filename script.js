const questions = [
  {q:"In menopause there is atrophic vaginitis.", a:true},
  {q:"Perimenopause is 3 years before and 1 year after menopause.", a:false},
  {q:"Hot flushes occur in about 5% of menopausal women.", a:false},
  {q:"Postmenopausal atrophic vaginitis may be due to decrease in estrogen.", a:true},
  {q:"Calcium is one of the general lines of treatment of menopause.", a:true},

  {q:"Antenatal care is part of preventive obstetrics.", a:true},
  {q:"The first trimester of pregnancy is from 12 to 28 weeks gestation.", a:false},
  {q:"Urine analysis is one of routine investigations of antenatal care.", a:true},
  {q:"Sonar is valuable in the first visit of antenatal care.", a:true},
  {q:"Pregnant woman must decrease water intake.", a:false},
  {q:"Folic acid must be used during the first 12 weeks of pregnancy.", a:true},

  {q:"Lochia is the uterine discharge during pregnancy.", a:false},
  {q:"Offensive lochia indicates infection.", a:true},
  {q:"Lochia is a pathological condition.", a:false},
  {q:"The first stage of lochia is lochia serosa.", a:false},
  {q:"Sudden suppression of lochia is beneficial.", a:false},

  {q:"Postnatal care program is of no value.", a:false},
  {q:"Persistence of vaginal bleeding for 6 weeks after delivery is normal.", a:false},
  {q:"Health education is of no value in postnatal care.", a:false},
  {q:"The choice of contraception is not one of the aims of postnatal care.", a:false},
  {q:"The first visit after labour is of value.", a:true},

  {q:"Macrosomia is one of the complications of postterm pregnancy.", a:true},
  {q:"In postterm pregnancy the nails are below finger tips.", a:false},
  {q:"In postterm pregnancy there is excessive vernix.", a:false},
  {q:"In postterm pregnancy the skin is dry.", a:true},

  {q:"Postpartum hemorrhage is one of the complications of anemia with pregnancy.", a:true},
  {q:"Anemia means increased hematocrit value.", a:false},
  {q:"Folic acid deficiency anemia is the commonest type of anemia in pregnancy.", a:false},
  {q:"In iron deficiency anemia MCV is decreased.", a:true},
  {q:"Ferrous salts can be used for treatment of iron deficiency anemia.", a:true},
  {q:"Parenteral iron can be used for treatment of iron deficiency anemia in pregnancy.", a:true},
  {q:"Oral iron can be used in iron deficiency anemia with malabsorption.", a:false},
  {q:"Iron deficiency anemia is macrocytic anemia.", a:false},

  {q:"Vesicular mole is one of the causes of DIC in pregnancy.", a:true},
  {q:"In DIC bleeding time is decreased.", a:false},

  {q:"Most tocolytic drugs are vasodilators.", a:true},
  {q:"Beta-adrenergic agonists can be used as tocolytic drugs.", a:true},

  {q:"Macrosomia is increase of fetal weight more than 3 kg.", a:false},
  {q:"Mini OGTT is done at 16–22 weeks.", a:true},
  {q:"Fasting blood glucose level is normally below 140 mg%.", a:false},
  {q:"The main item in ANC to control diabetes mellitus is diet and insulin.", a:true},
  {q:"The baby of diabetic mother is red, plethoric, and moon-faced.", a:true},
  {q:"The baby of diabetic mother has no congenital anomalies.", a:false},

  {q:"Premature rupture of membranes occurs before the beginning of labour pains.", a:true},
  {q:"Postnatal care is preventive obstetrics.", a:true},
  {q:"The first visit in postnatal care is after one month postpartum.", a:false},

  {q:"The most important cause of puerperal pyrexia is puerperal sepsis.", a:true},
  {q:"Mastitis is one of the causes of puerperal pyrexia.", a:true},
  {q:"Accumulation of milk in the breast is called breast abscess.", a:false},
  {q:"White blood cell count is not increased in mastitis.", a:false},
  {q:"Suppression of lactation is mandatory in treatment of breast abscess.", a:true},
  {q:"Suppression of lactation can be done by increasing suckling.", a:false},

  {q:"Subinvolution is failure of the uterus to regain its normal non-pregnant size.", a:true},
  {q:"Polyhydramnios can cause premature rupture of membranes.", a:true},
  {q:"pH of amniotic fluid is acidic.", a:false}
];

let index=0;
let answered=false;
let results=[];

const qText=document.getElementById("questionText");
const counter=document.getElementById("counter");
const trueBtn=document.getElementById("trueBtn");
const falseBtn=document.getElementById("falseBtn");
const nextBtn=document.getElementById("nextBtn");
const retryBtn=document.getElementById("retryBtn");
const qList=document.getElementById("questionsList");

function toggleMenu(){
  const m=document.getElementById("sideMenu");
  const o=document.getElementById("overlay");
  if(m.style.right==="0px"){m.style.right="-250px";o.style.display="none";}
  else{m.style.right="0";o.style.display="block";}
}

function startQuiz(){
  shuffle();
  index=0;
  results=Array(questions.length).fill(null);
  document.getElementById("home").style.display="none";
  document.getElementById("quiz").style.display="block";
  document.querySelector(".options").style.display="flex";
  document.getElementById("questionsBtn").style.display="block";
  retryBtn.style.display="none";
  loadQuestion();
}

function loadQuestion(){
  answered=false;
  trueBtn.style.background="#3498db";
  falseBtn.style.background="#3498db";
  nextBtn.style.display="none";
  counter.innerText=`Question ${index+1} / ${questions.length}`;
  qText.innerText=questions[index].q;
}

function answer(val){
  if(answered) return;
  answered=true;
  const correct=questions[index].a;
  results[index]=(val===correct);

  if(val===correct){
    (val?trueBtn:falseBtn).style.background="#27ae60";
  }else{
    (val?trueBtn:falseBtn).style.background="#e74c3c";
    (correct?trueBtn:falseBtn).style.background="#27ae60";
  }

  if(results.every(r=>r!==null)){
    finishQuiz();
  }else{
    nextBtn.style.display="inline-block";
  }
}

function nextQuestion(){
  index = results.findIndex((r,i)=>r===null && i>index);
  if(index===-1){
    index = results.findIndex(r=>r===null);
  }
  loadQuestion();
}

function finishQuiz(){
  qText.innerText=`✅ Finished — Score: ${results.filter(r=>r).length} / ${questions.length}`;
  document.querySelector(".options").style.display="none";
  document.getElementById("questionsBtn").style.display="none";
  nextBtn.style.display="none";
  retryBtn.style.display="inline-block";
}

function retryQuiz(){
  startQuiz();
}

function toggleQuestions(){
  qList.innerHTML="";
  qList.style.display=qList.style.display==="block"?"none":"block";
  results.forEach((r,i)=>{
    const d=document.createElement("div");
    d.className="q-item "+(r===true?"correct":r===false?"wrong":"unanswered");
    d.innerText=i+1;
    d.onclick=()=>{
      index=i;
      loadQuestion();
      qList.style.display="none";
    };
    qList.appendChild(d);
  });
}

function shuffle(){
  questions.sort(()=>Math.random()-0.5);
}