let matches = [
    {
        id: 1,
        name: "برشلونة × ريال مدريد",
        price: 50
    },
    {
        id: 2,
        name: "مانشستر سيتي × ليفربول",
        price: 40
    }
];

let tickets = [];

displayMatches();

function displayMatches() {

    let select = document.getElementById("matchSelect");
    let list = document.getElementById("matchesList");

    select.innerHTML = "";
    list.innerHTML = "";

    matches.forEach(match => {

        let option = document.createElement("option");

        option.value = match.id;
        option.textContent =
            `${match.name} - ${match.price} دولار`;

        select.appendChild(option);

        let li = document.createElement("li");

        li.textContent =
            `${match.name} - سعر التذكرة ${match.price}`;

        list.appendChild(li);
    });
}

function addMatch() {

    let team1 =
        document.getElementById("team1").value;

    let team2 =
        document.getElementById("team2").value;

    let price =
        document.getElementById("price").value;

    if(team1 === "" || team2 === "" || price === "") {
        alert("أدخل جميع البيانات");
        return;
    }

    matches.push({
        id: Date.now(),
        name: `${team1} × ${team2}`,
        price: price
    });

    displayMatches();

    document.getElementById("team1").value = "";
    document.getElementById("team2").value = "";
    document.getElementById("price").value = "";
}

function bookTicket() {

    let customer =
        document.getElementById("customerName").value;

    let matchId =
        document.getElementById("matchSelect").value;

    if(customer === "") {
        alert("أدخل اسم المشجع");
        return;
    }

    let match =
        matches.find(m => m.id == matchId);

    let ticketNumber =
        "TK" + Math.floor(Math.random() * 1000000);

    tickets.push({
        ticketNumber,
        customer,
        match: match.name
    });

    document.getElementById("ticketResult").innerHTML = `
        <div class="ticket-box">
            <h3>تم الحجز بنجاح ✅</h3>
            <p>رقم التذكرة: <strong>${ticketNumber}</strong></p>
            <p>الاسم: ${customer}</p>
            <p>المباراة: ${match.name}</p>
        </div>
    `;

    updateTicketsTable();

    document.getElementById("customerName").value = "";
}

function updateTicketsTable() {

    let table =
        document.getElementById("ticketsTable");

    table.innerHTML = "";

    tickets.forEach(ticket => {

        table.innerHTML += `
            <tr>
                <td>${ticket.ticketNumber}</td>
                <td>${ticket.customer}</td>
                <td>${ticket.match}</td>
            </tr>
        `;
    });
}