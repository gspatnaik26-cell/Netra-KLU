
/* ======================== 1. DIGITAL CLOCK ======================== */

function updateClock()
{
    const clock = document.getElementById("clock");

    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();

setInterval(updateClock, 1000);



/* ======================== 2. ROVER SEARCH ======================== */

const searchInput = document.getElementById("rover-search");

const fleetBody = document.getElementById("fleet-body");


if(searchInput && fleetBody)
{
    searchInput.addEventListener("input", function()
    {
        const searchValue = searchInput.value.toLowerCase();

        const rows = fleetBody.getElementsByTagName("tr");

        for(let i = 0; i < rows.length; i++)
        {
            const roverData = rows[i].textContent.toLowerCase();

            if(roverData.includes(searchValue))
            {
                rows[i].style.display = "";
            }
            else
            {
                rows[i].style.display = "none";
            }
        }

    });
}



/* ======================== 3. SELECT ROVER ROW ======================== */

if(fleetBody)
{
    fleetBody.addEventListener("click", function(event)
    {
        const selectedRow = event.target.closest("tr");

        if(selectedRow)
        {
            const rows = fleetBody.getElementsByTagName("tr");

            for(let i = 0; i < rows.length; i++)
            {
                rows[i].classList.remove("selected-row");
            }

            selectedRow.classList.add("selected-row");
        }

    });
}



/* ========================  4. DISPATCH MISSION  ======================== */

const dispatchButton = document.getElementById("dispatch-open");


if(dispatchButton)
{
    dispatchButton.addEventListener("click", function()
    {
        alert("Mission Dispatch Panel\n\nMission control is ready!\n\nSelect a rover and assign a mission.");

    });
}
