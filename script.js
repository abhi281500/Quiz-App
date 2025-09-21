 const start=document.getElementById('Start')
        const question=document.getElementById('qs')
      
        const next=document.getElementById('nxt')
        const result=document.getElementById('res')
        let currentIndex = 0;
        let mark=0;

        next.addEventListener('click',function(){
          currentIndex++;
          showquestions()
        })

        function showquestions() {

            const li = document.createElement('li')
            
           li.innerHTML  =questions[currentIndex].question
           question.appendChild(li)
            // li.appendChild(question)
            const option =questions[currentIndex].options
            
            option.forEach(function(e){
                let opt = document.createElement('button')
                opt.innerText = e;
                question.appendChild(opt)

                opt.addEventListener('click',function(){
                  if (opt.innerText === questions[currentIndex].correct) {
                    mark+=2;
                    result.innerHTML=mark;
                    opt.style.backgroundColor='green'
                  } else {
                    result.innerHTML =mark;
                    opt.style.backgroundColor = 'red';
                  }
                })
            })
            
        }

        function checkanswer(){
           
        }
        start.addEventListener('click',function(){
            showquestions();
        })
        

     const questions = [
  {
    question: "Capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    correct: "Delhi"
  },
  {
    question: "Largest planet in Solar System?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correct: "Jupiter"
  }
];