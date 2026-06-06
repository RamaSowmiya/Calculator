// ==========================
// SELECTING ELEMENTS
// ==========================

const display = document.getElementById("displayInput");

const buttons = document.querySelectorAll(".displayFunction");

const historyList = document.getElementById("historyList");



// ==========================
// VARIABLES
// ==========================

let currentInput = "";



// ==========================
// SOUND EFFECT
// ==========================

const clickSound = new Audio(
"https://www.soundjay.com/buttons/sounds/button-09.mp3"
);



// ==========================
// LOAD HISTORY FROM STORAGE
// ==========================

window.onload = function()
{

    localStorage.removeItem("calcHistory");

};
// {

//     let savedHistory =
//         JSON.parse(localStorage.getItem("calcHistory")) || [];



//     savedHistory.forEach(function(item)
//     {

//         addHistory(item);

//     });

// };



// ==========================
// BUTTON LOOP
// ==========================

buttons.forEach(function(button)
{

    button.addEventListener("click", function()
    {

        // sound
        clickSound.play();



        // // animation
        // button.style.transform = "scale(0.9)";



        // setTimeout(function()
        // {

        //     button.style.transform = "scale(1)";

        // }, 100);




        let value = button.innerText.trim();




        // convert x to *
        if(value === "x")
        {

            value = "*";

        }




        // power button
        if(value === "^")
        {

            value = "**";

        }




        // ==========================
        // EQUAL BUTTON
        // ==========================

        if(value === "=")
        {

            try
            {

                let expression = currentInput;

                let result = eval(currentInput);



// invalid math
if(result === Infinity ||
result === -Infinity ||
isNaN(result))
{

    throw new Error();

}



currentInput = result.toString();



                display.value = currentInput;



                // history item
                let historyItem =
                    expression + " = " + currentInput;



                addHistory(historyItem);



                saveHistory(historyItem);

            }

            catch(error)
            {

                display.value = "Error";

            }

        }




        // ==========================
        // DELETE BUTTON
        // ==========================

        else if(value === "del")
        {

            currentInput =
                currentInput.slice(0, -1);

            display.value = currentInput;

        }




        // ==========================
        // AC BUTTON
        // ==========================

        else if(value === "AC")
{

    currentInput = "";

    display.value = "";

    historyList.innerHTML = "";

    localStorage.removeItem("calcHistory");

}else if(value === "↩")
{

    currentInput =
    currentInput.slice(0,-1);

    display.value = currentInput;

}



        // ==========================
        // NORMAL BUTTONS
        // ==========================

        else
        {

            currentInput += value;

            display.value = currentInput;

        }

    });

});




// ==========================
// ADD HISTORY TO UI
// ==========================

function addHistory(text)
{

    const li = document.createElement("li");

    li.innerText = text;

    historyList.prepend(li);

}




// ==========================
// SAVE HISTORY
// ==========================

function saveHistory(text)
{

    let history =
        JSON.parse(localStorage.getItem("calcHistory")) || [];



    history.push(text);



    localStorage.setItem(
        "calcHistory",
        JSON.stringify(history)
    );

}


// left sidebar

// sidebar elements

const historyBtn =
document.getElementById("historyBtn");

const historySidebar =
document.getElementById("historySidebar");

const closeSidebar =
document.getElementById("closeSidebar");




// open sidebar

historyBtn.addEventListener("click",
function()
{

    historySidebar.classList.add("active");

});




// close sidebar

closeSidebar.addEventListener("click",
function()
{

    historySidebar.classList.remove("active");

});