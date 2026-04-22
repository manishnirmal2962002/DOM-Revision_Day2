function change(){

let ele = document.getElementById("container")
let newPara = document.createElement("h2")
newPara.innerText = "This is a heading tag"
ele.appendChild(newPara);
}


//--------------------------------------------------------------------------------------------------------------------------------------
function changeContent(){
    var div =document.getElementById("box")
    div.innerHTML +="<h2>this is heading</h2><p>this is a paragraph</p>"
}

//----------------------------------------------------------------------------------------------------------------------------------

function getData() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            let tableBody = document.getElementById("tableBody");
            tableBody.innerHTML = "";

            data.forEach(user => {
                let row = document.createElement("tr");

                row.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.address.city}</td>
                `;

                tableBody.appendChild(row);
            });
        })
        .catch(error => console.log("Error:", error));
}

//------------------------------------------------------------------------------------------------------------------------------

function loadImages() {
  const container = document.getElementById("container");
  container.innerHTML = "";

  fetch("https://picsum.photos/v2/list?page=1&limit=10")
    .then(res => res.json())
    .then(data => {
      data.forEach(item => {
        const img = document.createElement("img");
        img.src = item.download_url;
        img.width = 200;
        img.style.margin = "5px";

        container.appendChild(img);
      });
    })
    .catch(err => console.log(err));
}