let myLeads = []
let oldLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("save-tab")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

if(leadsFromLocalStorage)
{
    myLeads = leadsFromLocalStorage
     render(myLeads)
}

tabBtn.addEventListener("click", function(){
   chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        console.log(tabs)
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads",  JSON.stringify(myLeads))
        render(myLeads)
   })
   
})

function render(leads)
{
    let listItems = " "
    for(let i = 0;i<leads.length; i++)
    {
        listItems += `
                     <li>
                         <a href='${leads[i]}' target = '_blank'>
                            ${leads[i]}
                          </a>
                      </li>`
    }
    ulEl.innerHTML = listItems
}

inputBtn.addEventListener("click", function() {
    if(inputEl.value === "")
        return
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads",  JSON.stringify(myLeads))
    console.log(localStorage.getItem("myLeads"))
     render(myLeads)
})


deleteBtn.addEventListener("dblclick", function(){
    myLeads = [];
    localStorage.clear();
    render(myLeads)
})
