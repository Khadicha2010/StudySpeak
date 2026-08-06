suggestedTerms.append(item);


    });


};



// ======================
// Ручное добавление терминов
// ======================

addTerm.onclick=()=>{


    let value=termInput.value.trim();


    if(!value)return;


    terms.push(value);


    renderTerms();


saveData();


    termInput.value="";


};



function renderTerms(){


    termsList.innerHTML="";


    terms.forEach((term,index)=>{


        let item=document.createElement("div");

        item.className="term-item";


        let text=document.createElement("span");

        text.textContent=term;


        let button=document.createElement("button");

        button.textContent="Удалить";


        button.onclick=()=>{

            terms.splice(index,1);

            renderTerms();

saveData();

        };


        item.append(text,button);


        termsList.append(item);


    });


}



// ======================
// Тренировка
// ======================

function showRandomTerm(){


    let random;


    do{

        random=Math.floor(Math.random()*terms.length);

    }

    while(random===currentIndex && terms.length>1);



    currentIndex=random;


    currentTerm.textContent=terms[random];


    resetTimer();


}



startTimer.onclick=()=>{


    if(timer)return;


    timer=setInterval(()=>{


        time--;

        updateTimer();


        if(time<=0){


            clearInterval(timer);

            timer=null;


            alert("Время вышло!");

        }


    },1000);


};



function updateTimer(){


    timerDisplay.textContent =
    0:${time<10?"0":""}${time};

}



function resetTimer(){


    clearInterval(timer);

    timer=null;

    time=60;

    updateTimer();


}



nextTerm.onclick=()=>{

    showRandomTerm();

};


goodAnswer.onclick=()=>{

    showRandomTerm();

};


repeatAnswer.onclick=()=>{

    showRandomTerm();

};
// ======================
// Сохранение данных
// ======================

function saveData(){

    localStorage.setItem(
        "studyspeak_terms",
        JSON.stringify(terms)
    );

}



// Загрузка сохраненных терминов

function loadData(){

    const savedTerms =
    localStorage.getItem("studyspeak_terms");


    if(savedTerms){

        terms = JSON.parse(savedTerms);

        renderTerms();

    }

}


loadData();