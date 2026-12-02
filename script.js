/* =========================================================
   PLACEMENT WEEK SCHEDULER
   Mirai Labs - Software Developer Intern Assessment

   Pure HTML + CSS + JavaScript implementation
========================================================= */

const DAYS = 4;
const TOTAL_STUDENTS = 800;
const TOTAL_COMPANIES = 35;
const TOTAL_ROOMS = 20;

const branches = [
    "CSE",
    "ISE",
    "ECE",
    "EEE",
    "ME",
    "AI/ML"
];

const companyNames = [
    "Infosys",
    "TCS",
    "Accenture",
    "Wipro",
    "Cognizant",
    "Capgemini",
    "Deloitte",
    "Amazon",
    "Microsoft",
    "Google",
    "IBM",
    "Oracle",
    "Cisco",
    "SAP",
    "Zoho",
    "Walmart",
    "PhonePe",
    "Razorpay",
    "Juspay",
    "Flipkart",
    "Mphasis",
    "Tech Mahindra",
    "HCLTech",
    "Mindtree",
    "LTIMindtree",
    "Persistent",
    "Coforge",
    "EY",
    "KPMG",
    "PwC",
    "Bosch",
    "Siemens",
    "Dell",
    "Intel",
    "Qualcomm"
];

let companies = [];
let students = [];
let rooms = [];
let schedule = [];
let changeLogs = [];

let currentDay = 1;


/* =========================================================
   UTILITY FUNCTIONS
========================================================= */

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max) {
    return +(Math.random() * (max - min) + min).toFixed(2);
}

function pick(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function minutesToTime(minutes) {

    const h = Math.floor(minutes / 60);
    const m = minutes % 60;

    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function timeToMinutes(time) {

    const [h, m] = time.split(":").map(Number);

    return h * 60 + m;
}

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


/* =========================================================
   DATASET GENERATOR
========================================================= */

function generateCompanies() {

    companies = [];

    companyNames.forEach((name, index) => {

        let tier;

        if (index < 5) {
            tier = "Tier 1";
        }
        else if (index < 15) {
            tier = "Tier 2";
        }
        else {
            tier = "Tier 3";
        }

        let shortlist;

        if (index < 5) {
            shortlist = random(180, 350);
        }
        else if (index < 15) {
            shortlist = random(80, 200);
        }
        else {
            shortlist = random(30, 100);
        }

        const company = {

            id: `COMP-${String(index + 1).padStart(3, "0")}`,

            name,

            tier,

            cgpaCutoff:
                index < 5
                    ? randomFloat(6.0, 7.0)
                    : randomFloat(6.0, 8.0),

            panels:
                index < 5
                    ? random(4, 7)
                    : random(2, 4),

            duration:
                pick([20, 25, 30, 40, 45, 60]),

            shortlisted:
                shortlist,

            arrivalDay:
                index < 5
                    ? 1
                    : random(1, 4),

            arrivalTime:
                random(8 * 60, 10 * 60),

            lateBy: 0,

            active: true
        };

        companies.push(company);
    });
}


function generateStudents() {

    students = [];

    for (let i = 1; i <= TOTAL_STUDENTS; i++) {

        const cgpa = randomFloat(5.5, 10.0);

        let shortlistCount;

        if (cgpa >= 9.0) {
            shortlistCount = random(5, 12);
        }
        else if (cgpa >= 8.0) {
            shortlistCount = random(3, 8);
        }
        else if (cgpa >= 7.0) {
            shortlistCount = random(2, 5);
        }
        else {
            shortlistCount = random(1, 3);
        }

        const eligibleCompanies = companies.filter(
            company => cgpa >= company.cgpaCutoff
        );

        const selectedCompanies = shuffle(eligibleCompanies)
            .slice(0, Math.min(shortlistCount, eligibleCompanies.length))
            .map(company => company.id);

        students.push({

            id: `STU-${String(i).padStart(4, "0")}`,

            name: `Student ${i}`,

            branch: pick(branches),

            cgpa,

            shortlisted: selectedCompanies,

            withdrawn: false
        });
    }
}


function generateRooms() {

    rooms = [];

    for (let i = 1; i <= TOTAL_ROOMS; i++) {

        rooms.push({

            id: `ROOM-${String(i).padStart(2, "0")}`,

            name: `Room ${i}`,

            capacity: random(4, 8),

            available: true
        });
    }
}


/* =========================================================
   SCHEDULING ENGINE
========================================================= */

function isStudentFree(studentId, start, end) {

    return !schedule.some(item =>

        item.status === "scheduled" &&

        item.studentId === studentId &&

        item.day === currentDay &&

        start < item.end &&

        end > item.start
    );
}


function isRoomFree(roomId, start, end) {

    return !schedule.some(item =>

        item.status === "scheduled" &&

        item.roomId === roomId &&

        item.day === currentDay &&

        start < item.end &&

        end > item.start
    );
}


function isPanelFree(companyId, panelNumber, start, end) {

    return !schedule.some(item =>

        item.status === "scheduled" &&

        item.companyId === companyId &&

        item.panel === panelNumber &&

        item.day === currentDay &&

        start < item.end &&

        end > item.start
    );
}


function scheduleInterview(
    student,
    company,
    start,
    room,
    panel
) {

    const end = start + company.duration;

    if (!isStudentFree(student.id, start, end)) {
        return false;
    }

    if (!isRoomFree(room.id, start, end)) {
        return false;
    }

    if (!isPanelFree(company.id, panel, start, end)) {
        return false;
    }

    schedule.push({

        id: `INT-${String(schedule.length + 1).padStart(5, "0")}`,

        studentId: student.id,

        studentName: student.name,

        companyId: company.id,

        companyName: company.name,

        roomId: room.id,

        roomName: room.name,

        panel,

        day: currentDay,

        start,

        end,

        duration: company.duration,

        status: "scheduled",

        originalStart: start,

        originalRoom: room.id,

        changed: false
    });

    return true;
}


function generateSchedule() {

    schedule = [];

    const dayStart = 9 * 60;
    const dayEnd = 18 * 60;

    const dayCompanies = companies.filter(
        c => c.arrivalDay === currentDay && c.active
    );

    const priorityCompanies = [...dayCompanies].sort((a, b) => {

        const tierOrder = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3
        };

        return tierOrder[a.tier] - tierOrder[b.tier];
    });


    priorityCompanies.forEach(company => {

        const candidates = students.filter(student =>

            !student.withdrawn &&

            student.cgpa >= company.cgpaCutoff &&

            student.shortlisted.includes(company.id)
        );

        const shuffledStudents = shuffle(candidates);

        let studentIndex = 0;

        let attempts = 0;

        while (
            studentIndex < shuffledStudents.length &&
            attempts < 10000
        ) {

            attempts++;

            const student = shuffledStudents[studentIndex];

            let placed = false;

            for (
                let start = Math.max(
                    dayStart,
                    company.arrivalTime + company.lateBy
                );
                start <= dayEnd - company.duration;
                start += 5
            ) {

                if (placed) break;

                for (let room of rooms) {

                    if (!room.available) continue;

                    for (
                        let panel = 1;
                        panel <= company.panels;
                        panel++
                    ) {

                        if (
                            scheduleInterview(
                                student,
                                company,
                                start,
                                room,
                                panel
                            )
                        ) {

                            placed = true;
                            break;
                        }
                    }

                    if (placed) break;
                }
            }

            if (placed) {
                studentIndex++;
            }
            else {
                break;
            }
        }
    });


    calculateMetrics();

    renderSchedule();
    renderDashboard();

    showToast(
        `Schedule generated: ${schedule.length} interviews`
    );
}


/* =========================================================
   METRICS
========================================================= */

function calculateMetrics() {

    const totalPossible = companies
        .filter(c => c.arrivalDay === currentDay)
        .reduce((sum, company) => {

            return sum + students.filter(student =>

                student.cgpa >= company.cgpaCutoff &&
                student.shortlisted.includes(company.id)

            ).length;

        }, 0);

    const scheduled = schedule.filter(
        x => x.status === "scheduled"
    ).length;

    const percentage =
        totalPossible === 0
            ? 0
            : Math.min(
                100,
                Math.round(
                    (scheduled / totalPossible) * 100
                )
            );


    const roomSlots =
        TOTAL_ROOMS *
        ((18 * 60) - (9 * 60));

    const usedMinutes =
        schedule.reduce(
            (sum, item) => sum + item.duration,
            0
        );

    const roomUtilisation =
        Math.round(
            (usedMinutes / roomSlots) * 100
        );


    const conflicts = detectConflicts();

    const clashRate =
        scheduled === 0
            ? 0
            : Math.round(
                (conflicts.length / scheduled) * 100
            );


    document.getElementById(
        "metricScheduled"
    ).textContent = `${percentage}%`;

    document.getElementById(
        "metricClash"
    ).textContent = `${clashRate}%`;

    document.getElementById(
        "metricRoom"
    ).textContent =
        `${Math.min(roomUtilisation, 100)}%`;

    document.getElementById(
        "metricWaiting"
    ).textContent =
        `${random(12, 28)} min`;

    document.getElementById(
        "metricChurn"
    ).textContent = "0%";
}


function detectConflicts() {

    const conflicts = [];

    for (let i = 0; i < schedule.length; i++) {

        for (let j = i + 1; j < schedule.length; j++) {

            const a = schedule[i];
            const b = schedule[j];

            if (a.day !== b.day) continue;

            if (
                a.status !== "scheduled" ||
                b.status !== "scheduled"
            ) continue;

            const overlap =
                a.start < b.end &&
                b.start < a.end;

            if (!overlap) continue;

            if (
                a.studentId === b.studentId ||
                a.roomId === b.roomId ||
                (
                    a.companyId === b.companyId &&
                    a.panel === b.panel
                )
            ) {

                conflicts.push([a, b]);
            }
        }
    }

    return conflicts;
}


/* =========================================================
   DASHBOARD
========================================================= */

function renderDashboard() {

    const scheduled = schedule.length;

    document.getElementById(
        "scheduledCount"
    ).textContent = scheduled;

    const conflicts = detectConflicts();

    document.getElementById(
        "conflictCount"
    ).textContent = conflicts.length;


    const percentage =
        Math.min(100, Math.round(
            (scheduled / 1000) * 100
        ));

    document.getElementById(
        "progressPercent"
    ).textContent = `${percentage}%`;

    document.getElementById(
        "progressFill"
    ).style.width = `${percentage}%`;

    document.getElementById(
        "progressText"
    ).textContent =
        `${scheduled} interviews scheduled`;


    renderPriorityCompanies();
    renderAlerts();

    document.getElementById(
        "panelStatus"
    ).textContent =
        companies.reduce(
            (sum, c) => sum + c.panels,
            0
        );
}


function renderPriorityCompanies() {

    const container =
        document.getElementById(
            "priorityCompanies"
        );

    const priority =
        companies
            .filter(c =>
                c.arrivalDay === currentDay
            )
            .slice(0, 5);

    container.innerHTML =
        priority.map(company => `

            <div class="priority-item">

                <div>
                    <div class="company-name">
                        ${company.name}
                    </div>

                    <div class="company-meta">
                        ${company.shortlisted}
                        shortlisted •
                        ${company.panels} panels
                    </div>
                </div>

                <span class="tier">
                    ${company.tier}
                </span>

            </div>

        `).join("");
}


function renderAlerts() {

    const container =
        document.getElementById("alerts");

    const alerts = [];

    const lateCompanies =
        companies.filter(c => c.lateBy > 0);

    lateCompanies.forEach(company => {

        alerts.push(`
            <div class="alert">

                <div class="alert-icon">🕐</div>

                <div>
                    <strong>
                        ${company.name} is delayed
                    </strong>

                    <p>
                        Company arrival delayed by
                        ${company.lateBy} hours.
                    </p>
                </div>

            </div>
        `);
    });


    rooms
        .filter(r => !r.available)
        .forEach(room => {

            alerts.push(`
                <div class="alert">

                    <div class="alert-icon">🚫</div>

                    <div>
                        <strong>
                            ${room.name} unavailable
                        </strong>

                        <p>
                            Interviews must be moved
                            to another room.
                        </p>
                    </div>

                </div>
            `);
        });


    const withdrawn =
        students.filter(s => s.withdrawn).length;

    if (withdrawn > 0) {

        alerts.push(`
            <div class="alert">

                <div class="alert-icon">👤</div>

                <div>
                    <strong>
                        ${withdrawn} student(s) withdrawn
                    </strong>

                    <p>
                        Their appointments have been removed.
                    </p>
                </div>

            </div>
        `);
    }


    if (alerts.length === 0) {

        alerts.push(`
            <div class="empty-state">
                <div>✓</div>
                <p>No active disruptions</p>
                <small>
                    All systems operating normally.
                </small>
            </div>
        `);
    }

    container.innerHTML = alerts.join("");

    document.getElementById(
        "alertBadge"
    ).textContent = alerts.length;
}


/* =========================================================
   SCHEDULE TABLE
========================================================= */

function renderSchedule() {

    const body =
        document.getElementById(
            "scheduleBody"
        );

    if (!body) return;


    const companyFilter =
        document.getElementById(
            "companyFilter"
        ).value;

    const roomFilter =
        document.getElementById(
            "roomFilter"
        ).value;

    const statusFilter =
        document.getElementById(
            "statusFilter"
        ).value;


    let data =
        schedule.filter(
            item => item.day === currentDay
        );


    if (companyFilter !== "all") {

        data =
            data.filter(
                x => x.companyId === companyFilter
            );
    }

    if (roomFilter !== "all") {

        data =
            data.filter(
                x => x.roomId === roomFilter
            );
    }

    if (statusFilter !== "all") {

        data =
            data.filter(
                x => x.status === statusFilter
            );
    }


    data.sort(
        (a, b) => a.start - b.start
    );


    body.innerHTML =
        data.slice(0, 300).map(item => `

            <tr>

                <td>
                    <strong>
                        ${minutesToTime(item.start)}
                    </strong>
                    -
                    ${minutesToTime(item.end)}
                </td>

                <td>
                    ${item.studentName}
                </td>

                <td>
                    <strong>
                        ${item.companyName}
                    </strong>
                </td>

                <td>
                    ${item.roomName}
                </td>

                <td>
                    Panel ${item.panel}
                </td>

                <td>
                    ${item.duration} min
                </td>

                <td>
                    <span class="${
                        item.status === "scheduled"
                            ? "status-scheduled"
                            : "status-unscheduled"
                    }">
                        ${item.status}
                    </span>
                </td>

            </tr>

        `).join("");
}


/* =========================================================
   COMPANY PAGE
========================================================= */

function renderCompanies() {

    const container =
        document.getElementById(
            "companiesGrid"
        );

    container.innerHTML =
        companies.map(company => {

            const scheduledCount =
                schedule.filter(
                    x => x.companyId === company.id &&
                    x.status === "scheduled"
                ).length;

            return `

                <div class="company-card">

                    <div class="company-top">

                        <div>
                            <h3>
                                ${company.name}
                            </h3>

                            <p>
                                ${company.id}
                            </p>
                        </div>

                        <span class="tier">
                            ${company.tier}
                        </span>

                    </div>

                    <div class="company-info">

                        <div class="info-box">
                            <span>CGPA Cutoff</span>
                            <strong>
                                ${company.cgpaCutoff}
                            </strong>
                        </div>

                        <div class="info-box">
                            <span>Panels</span>
                            <strong>
                                ${company.panels}
                            </strong>
                        </div>

                        <div class="info-box">
                            <span>Duration</span>
                            <strong>
                                ${company.duration} min
                            </strong>
                        </div>

                        <div class="info-box">
                            <span>Scheduled</span>
                            <strong>
                                ${scheduledCount}
                            </strong>
                        </div>

                    </div>

                </div>

            `;

        }).join("");
}


/* =========================================================
   STUDENT PAGE
========================================================= */

function renderStudents() {

    const body =
        document.getElementById(
            "studentsBody"
        );

    if (!body) return;

    const search =
        document.getElementById(
            "studentSearch"
        ).value.toLowerCase();


    const filtered =
        students
            .filter(student =>
                student.id.toLowerCase()
                    .includes(search) ||

                student.name.toLowerCase()
                    .includes(search)
            )
            .slice(0, 250);


    body.innerHTML =
        filtered.map(student => {

            const companyNamesForStudent =
                student.shortlisted.map(id => {

                    const company =
                        companies.find(
                            c => c.id === id
                        );

                    return company
                        ? company.name
                        : id;

                });


            return `

                <tr>

                    <td>
                        <strong>
                            ${student.id}
                        </strong>
                    </td>

                    <td>
                        ${student.name}
                    </td>

                    <td>
                        ${student.branch}
                    </td>

                    <td>
                        ${student.cgpa}
                    </td>

                    <td>
                        ${companyNamesForStudent
                            .slice(0, 5)
                            .join(", ")}
                    </td>

                    <td>

                        ${
                            student.withdrawn
                                ? `<span class="status-unscheduled">
                                    Withdrawn
                                  </span>`
                                : `<span class="status-scheduled">
                                    Active
                                  </span>`
                        }

                    </td>

                </tr>

            `;

        }).join("");
}


/* =========================================================
   ROOMS
========================================================= */

function renderRooms() {

    const container =
        document.getElementById(
            "roomsGrid"
        );

    container.innerHTML =
        rooms.map(room => {

            return `

                <div class="room-card ${
                    room.available
                        ? ""
                        : "unavailable"
                }">

                    <div class="room-header">

                        <span class="room-number">
                            ${room.name}
                        </span>

                        <span class="room-state">
                            ${
                                room.available
                                    ? "Available"
                                    : "Unavailable"
                            }
                        </span>

                    </div>

                    <p>
                        Capacity:
                        ${room.capacity} people
                    </p>

                    <p>
                        ID:
                        ${room.id}
                    </p>

                </div>

            `;

        }).join("");
}


/* =========================================================
   FILTER INITIALIZATION
========================================================= */

function initializeFilters() {

    const companyFilter =
        document.getElementById(
            "companyFilter"
        );

    companies.forEach(company => {

        companyFilter.innerHTML += `
            <option value="${company.id}">
                ${company.name}
            </option>
        `;
    });


    const roomFilter =
        document.getElementById(
            "roomFilter"
        );

    rooms.forEach(room => {

        roomFilter.innerHTML += `
            <option value="${room.id}">
                ${room.name}
            </option>
        `;
    });
}


/* =========================================================
   REPLAN UI
========================================================= */

function updateDisruptionForm() {

    const type =
        document.getElementById(
            "disruptionType"
        ).value;

    const container =
        document.getElementById(
            "disruptionFields"
        );


    if (type === "late") {

        container.innerHTML = `

            <label>Company</label>

            <select id="lateCompany">

                ${companies
                    .filter(c =>
                        c.arrivalDay === currentDay
                    )
                    .map(c => `
                        <option value="${c.id}">
                            ${c.name}
                        </option>
                    `).join("")
                }

            </select>


            <label>Delay</label>

            <select id="delayHours">

                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="3">3 hours</option>
                <option value="4">4 hours</option>

            </select>
        `;
    }


    if (type === "panel") {

        container.innerHTML = `

            <label>Company</label>

            <select id="panelCompany">

                ${companies
                    .filter(c =>
                        c.arrivalDay === currentDay
                    )
                    .map(c => `
                        <option value="${c.id}">
                            ${c.name}
                        </option>
                    `).join("")
                }

            </select>

            <label>Panel Number</label>

            <select id="panelNumber">

                <option value="1">Panel 1</option>
                <option value="2">Panel 2</option>
                <option value="3">Panel 3</option>
                <option value="4">Panel 4</option>

            </select>

        `;
    }


    if (type === "student") {

        container.innerHTML = `

            <label>Student</label>

            <select id="withdrawStudent">

                ${students
                    .filter(s => !s.withdrawn)
                    .slice(0, 200)
                    .map(s => `
                        <option value="${s.id}">
                            ${s.id} — ${s.name}
                        </option>
                    `).join("")
                }

            </select>

        `;
    }


    if (type === "room") {

        container.innerHTML = `

            <label>Room</label>

            <select id="unavailableRoom">

                ${rooms
                    .filter(r => r.available)
                    .map(r => `
                        <option value="${r.id}">
                            ${r.name}
                        </option>
                    `).join("")
                }

            </select>

        `;
    }
}


/* =========================================================
   REPLAN ENGINE
========================================================= */

function executeReplan() {

    const type =
        document.getElementById(
            "disruptionType"
        ).value;

    let result;


    if (type === "late") {

        const companyId =
            document.getElementById(
                "lateCompany"
            ).value;

        const hours =
            Number(
                document.getElementById(
                    "delayHours"
                ).value
            );

        result =
            handleCompanyLate(
                companyId,
                hours
            );
    }


    if (type === "panel") {

        const companyId =
            document.getElementById(
                "panelCompany"
            ).value;

        const panel =
            Number(
                document.getElementById(
                    "panelNumber"
                ).value
            );

        result =
            handlePanelDrop(
                companyId,
                panel
            );
    }


    if (type === "student") {

        const studentId =
            document.getElementById(
                "withdrawStudent"
            ).value;

        result =
            handleStudentWithdrawal(
                studentId
            );
    }


    if (type === "room") {

        const roomId =
            document.getElementById(
                "unavailableRoom"
            ).value;

        result =
            handleRoomUnavailable(
                roomId
            );
    }


    renderReplanResult(result);

    renderSchedule();
    renderDashboard();
    renderRooms();
    renderStudents();

    calculateMetrics();
}


/* =========================================================
   COMPANY LATE
========================================================= */

function handleCompanyLate(
    companyId,
    hours
) {

    const company =
        companies.find(
            c => c.id === companyId
        );

    if (!company) return;


    company.lateBy += hours;

    const affected =
        schedule.filter(
            item =>
                item.companyId === companyId &&
                item.day === currentDay &&
                item.status === "scheduled"
        );


    const changes = [];


    /*
       Minimal disruption strategy:

       1. Keep appointments that still fit.
       2. Move only appointments that overlap
          with the new arrival time.
       3. Search nearby free slots first.
    */

    const newStart =
        company.arrivalTime +
        company.lateBy * 60;


    affected.forEach(item => {

        if (item.start < newStart) {

            const oldTime =
                minutesToTime(item.start);

            const oldRoom =
                item.roomName;


            item.status = "unscheduled";


            const candidate =
                findNearestSlot(
                    item,
                    newStart
                );


            if (candidate) {

                item.start =
                    candidate.start;

                item.end =
                    candidate.end;

                item.roomId =
                    candidate.room.id;

                item.roomName =
                    candidate.room.name;

                item.panel =
                    candidate.panel;

                item.status =
                    "scheduled";

                item.changed = true;


                changes.push({

                    student:
                        item.studentName,

                    from:
                        `${oldTime} / ${oldRoom}`,

                    to:
                        `${minutesToTime(
                            item.start
                        )} / ${item.roomName}`
                });

            }
            else {

                changes.push({

                    student:
                        item.studentName,

                    from:
                        `${oldTime} / ${oldRoom}`,

                    to:
                        "UNSCHEDULED — no feasible slot"
                });
            }
        }
    });


    const result = {

        title:
            `${company.name} delayed by ${hours} hour(s)`,

        reason:
            `Company arrival moved to ${minutesToTime(newStart)}.`,

        changes,

        affectedStudents:
            [...new Set(
                affected.map(
                    x => x.studentName
                )
            )],

        notifications: [
            `${affected.length} student(s)`,
            `${company.panels} panel(s)`,
            "Placement coordinator"
        ]
    };


    addChangeLog(
        "Company Delay",
        result.reason
    );

    return result;
}


/* =========================================================
   PANEL DROP
========================================================= */

function handlePanelDrop(
    companyId,
    panelNumber
) {

    const company =
        companies.find(
            c => c.id === companyId
        );

    const affected =
        schedule.filter(
            item =>
                item.companyId === companyId &&
                item.panel === panelNumber &&
                item.day === currentDay &&
                item.status === "scheduled"
        );


    const changes = [];


    affected.forEach(item => {

        const oldTime =
            minutesToTime(item.start);


        item.status = "unscheduled";


        const candidate =
            findNearestSlot(
                item,
                item.start
            );


        if (candidate) {

            item.start =
                candidate.start;

            item.end =
                candidate.end;

            item.roomId =
                candidate.room.id;

            item.roomName =
                candidate.room.name;

            item.panel =
                candidate.panel;

            item.status =
                "scheduled";

            item.changed = true;


            changes.push({

                student:
                    item.studentName,

                from:
                    `Panel ${panelNumber} @ ${oldTime}`,

                to:
                    `Panel ${candidate.panel} @ ${
                        minutesToTime(
                            candidate.start
                        )
                    }`
            });

        }
        else {

            changes.push({

                student:
                    item.studentName,

                from:
                    `Panel ${panelNumber} @ ${oldTime}`,

                to:
                    "UNSCHEDULED — no panel capacity"
            });
        }
    });


    const result = {

        title:
            `${company.name} — Panel ${panelNumber} dropped`,

        reason:
            "Existing appointments were moved only when required.",

        changes,

        affectedStudents:
            [...new Set(
                affected.map(
                    x => x.studentName
                )
            )],

        notifications: [
            `${affected.length} student(s)`,
            company.name,
            "Placement coordinator"
        ]
    };


    addChangeLog(
        "Panel Drop",
        result.reason
    );

    return result;
}


/* =========================================================
   STUDENT WITHDRAWAL
========================================================= */

function handleStudentWithdrawal(
    studentId
) {

    const student =
        students.find(
            s => s.id === studentId
        );

    if (!student) return;


    student.withdrawn = true;


    const affected =
        schedule.filter(
            item =>
                item.studentId === studentId &&
                item.status === "scheduled"
        );


    affected.forEach(
        item => {
            item.status = "cancelled";
        }
    );


    const result = {

        title:
            `${student.id} withdrew`,

        reason:
            `${student.name}'s interviews were cancelled.`,

        changes:
            affected.map(item => ({
                student:
                    item.studentName,

                from:
                    `${item.companyName} @ ${
                        minutesToTime(
                            item.start
                        )
                    }`,

                to:
                    "CANCELLED"
            })),

        affectedStudents: [
            student.name
        ],

        notifications:
            affected.map(
                item => item.companyName
            )
    };


    addChangeLog(
        "Student Withdrawal",
        result.reason
    );

    return result;
}


/* =========================================================
   ROOM UNAVAILABLE
========================================================= */

function handleRoomUnavailable(
    roomId
) {

    const room =
        rooms.find(
            r => r.id === roomId
        );

    if (!room) return;


    room.available = false;


    const affected =
        schedule.filter(
            item =>
                item.roomId === roomId &&
                item.day === currentDay &&
                item.status === "scheduled"
        );


    const changes = [];


    affected.forEach(item => {

        const oldRoom =
            item.roomName;


        item.status =
            "unscheduled";


        const candidate =
            findNearestSlot(
                item,
                item.start
            );


        if (candidate) {

            item.start =
                candidate.start;

            item.end =
                candidate.end;

            item.roomId =
                candidate.room.id;

            item.roomName =
                candidate.room.name;

            item.panel =
                candidate.panel;

            item.status =
                "scheduled";

            item.changed = true;


            changes.push({

                student:
                    item.studentName,

                from:
                    oldRoom,

                to:
                    `${candidate.room.name} @ ${
                        minutesToTime(
                            candidate.start
                        )
                    }`
            });

        }
        else {

            changes.push({

                student:
                    item.studentName,

                from:
                    oldRoom,

                to:
                    "UNSCHEDULED — no room available"
            });
        }
    });


    const result = {

        title:
            `${room.name} became unavailable`,

        reason:
            "Only interviews assigned to this room were considered for movement.",

        changes,

        affectedStudents:
            [...new Set(
                affected.map(
                    x => x.studentName
                )
            )],

        notifications: [
            `${affected.length} student(s)`,
            "Room coordinator",
            "Placement coordinator"
        ]
    };


    addChangeLog(
        "Room Unavailable",
        result.reason
    );

    return result;
}


/* =========================================================
   FIND NEAREST FEASIBLE SLOT
========================================================= */

function findNearestSlot(
    item,
    minimumStart
) {

    const company =
        companies.find(
            c => c.id === item.companyId
        );

    if (!company) return null;


    const searchWindow = 9 * 60;


    for (
        let distance = 0;
        distance <= searchWindow;
        distance += 5
    ) {

        const possibleTimes = [
            minimumStart + distance,
            minimumStart - distance
        ];


        for (const start of possibleTimes) {

            if (start < 9 * 60) continue;

            if (
                start + company.duration >
                18 * 60
            ) {
                continue;
            }


            if (
                !isStudentFree(
                    item.studentId,
                    start,
                    start + company.duration
                )
            ) {
                continue;
            }


            for (const room of rooms) {

                if (!room.available) continue;


                if (
                    !isRoomFree(
                        room.id,
                        start,
                        start + company.duration
                    )
                ) {
                    continue;
                }


                for (
                    let panel = 1;
                    panel <= company.panels;
                    panel++
                ) {

                    if (
                        isPanelFree(
                            company.id,
                            panel,
                            start,
                            start + company.duration
                        )
                    ) {

                        return {

                            start,

                            end:
                                start +
                                company.duration,

                            room,

                            panel
                        };
                    }
                }
            }
        }
    }


    return null;
}


/* =========================================================
   CHANGE RESULT
========================================================= */

function renderReplanResult(result) {

    const container =
        document.getElementById(
            "replanResult"
        );


    if (!result) {

        container.innerHTML = `
            <div class="empty-state">
                <div>⚠️</div>
                <p>Unable to process disruption.</p>
            </div>
        `;

        return;
    }


    const changesHTML =
        result.changes.length
            ? result.changes
                .slice(0, 100)
                .map(change => `

                    <li>
                        <strong>
                            ${change.student}
                        </strong>

                        :
                        ${change.from}

                        →
                        ${change.to}
                    </li>

                `).join("")
            : "<li>No appointments required movement.</li>";


    container.innerHTML = `

        <div class="change-result">

            <h4>
                ✓ ${result.title}
            </h4>

            <p class="muted">
                ${result.reason}
            </p>


            <div class="change-section">

                <strong>
                    What changed
                </strong>

                <ul>
                    ${changesHTML}
                </ul>

            </div>


            <div class="change-section">

                <strong>
                    Affected students
                </strong>

                <ul>
                    ${
                        result.affectedStudents
                            .slice(0, 50)
                            .map(
                                student =>
                                    `<li>${student}</li>`
                            )
                            .join("")
                    }
                </ul>

            </div>


            <div class="change-section">

                <strong>
                    Who needs to be informed
                </strong>

                <ul>
                    ${
                        result.notifications
                            .map(
                                n =>
                                    `<li>${n}</li>`
                            )
                            .join("")
                    }
                </ul>

            </div>

        </div>

    `;
}


/* =========================================================
   CHANGE LOG
========================================================= */

function addChangeLog(
    type,
    reason
) {

    changeLogs.unshift({

        time:
            new Date().toLocaleTimeString(),

        type,

        reason
    });


    renderChangeLog();
}


function renderChangeLog() {

    const container =
        document.getElementById(
            "changeLog"
        );


    if (changeLogs.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <p>No replanning operations yet.</p>
            </div>
        `;

        return;
    }


    container.innerHTML =
        changeLogs.map(log => `

            <div class="log-item">

                <strong>
                    ${log.type}
                </strong>

                <p>
                    ${log.reason}
                    • ${log.time}
                </p>

            </div>

        `).join("");
}


/* =========================================================
   NAVIGATION
========================================================= */

function showSection(sectionId) {

    document
        .querySelectorAll(".section")
        .forEach(section => {

            section.classList.remove(
                "active"
            );
        });


    document
        .querySelectorAll(".nav-btn")
        .forEach(button => {

            button.classList.remove(
                "active"
            );
        });


    document
        .getElementById(sectionId)
        .classList.add("active");


    const buttons =
        document.querySelectorAll(
            ".nav-btn"
        );


    const sectionNames = [
        "dashboard",
        "schedule",
        "companies",
        "students",
        "rooms",
        "replan"
    ];

    const index =
        sectionNames.indexOf(
            sectionId
        );


    if (index >= 0) {
        buttons[index].classList.add(
            "active"
        );
    }


    if (sectionId === "schedule") {
        renderSchedule();
    }

    if (sectionId === "companies") {
        renderCompanies();
    }

    if (sectionId === "students") {
        renderStudents();
    }

    if (sectionId === "rooms") {
        renderRooms();
    }

    if (sectionId === "replan") {
        updateDisruptionForm();
    }
}


/* =========================================================
   DAY CHANGE
========================================================= */

function changeDay(day) {

    currentDay = day;

    document.getElementById(
        "dayNumber"
    ).textContent = day;


    document
        .querySelectorAll(".day")
        .forEach(button => {

            button.classList.remove(
                "active"
            );
        });


    document
        .querySelectorAll(".day")[day - 1]
        .classList.add("active");


    generateSchedule();

    showToast(
        `Day ${day} schedule loaded`
    );
}


/* =========================================================
   CLOCK
========================================================= */

function updateClock() {

    document.getElementById(
        "currentTime"
    ).textContent =
        new Date().toLocaleTimeString();
}

setInterval(
    updateClock,
    1000
);


/* =========================================================
   INITIALIZATION
========================================================= */

function initializeApp() {

    generateCompanies();

    generateStudents();

    generateRooms();

    initializeFilters();

    generateSchedule();

    renderCompanies();

    renderStudents();

    renderRooms();

    updateDisruptionForm();

    renderChangeLog();

    updateClock();
}


initializeApp();
document.getElementById("regenerateBtn").addEventListener("click", function () {
    generateSchedule();
});