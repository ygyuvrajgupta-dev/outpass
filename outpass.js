const sample = [{
    from: '15/12/2026',
    to: '15/12/2026',
    time: '12:30 AM',
    hour: 'Off Hour',
    contact: '9555049060',
    pass: '004641',
    purpose: 'Market',
    address: 'Sohna 9628362626',
    status: "Mr. Naveen Kumar - 9329 Level 1 (Warden) => Approved Remark=> 'Approval Level OK'"
}, {
    from: '14/12/2026',
    to: '14/12/2026',
    time: '4:00 PM',
    hour: 'Off Hour',
    contact: '9555049060',
    pass: '004607',
    purpose: 'Market',
    address: 'Sohna',
    status: 'Pending approval'
}];
let data = [];
const WARDEN_PIN = "1234";

function render() {
    document.getElementById('requests').innerHTML = data.map((r) => `<article class="request-card"><div class="fields">
<div class="field"><label>From</label><b>${r.from}</b></div><div class="field"><label>To</label><b>${r.to}</b></div><div class="field"><label>Time</label><b>${r.time}</b></div>
<div class="field"><label>Hour Type</label><b>${r.hour}</b></div><div class="field"><label>Contact</label><b>${r.contact}</b></div><div class="field"><label>Gate Pass</label><b>${r.pass||'—'}</b></div>
<div class="field full"><label>Purpose</label><b>${r.purpose}</b></div><div class="field full"><label>Address</label><b>${r.address}</b></div><div class="field full"><label>Status</label><b style="color: ${r.status && r.status.includes('Approved') ? '#4caf50' : r.status && r.status.includes('Pending') ? '#ff9800' : '#999'}">${r.status || 'Submitted - awaiting approval'}</b></div>
</div><div class="actions"><button class="print" onclick="window.print()" title="Print">▣</button></div></article>`).join('')
}

function show(id) {
    ['homePage', 'gatePage', 'otherPage'].forEach(x => document.getElementById(x).style.display = x === id ? 'block' : 'none');
    document.getElementById('content').scrollTop = 0;
    document.getElementById('blueBand').style.display = id === 'otherPage' ? 'none' : 'block';
    document.getElementById('homeNav').classList.toggle('active', id === 'homePage')
}

function showGate() {
    show('gatePage');
    render()
}

function simplePage(name) {
    show('otherPage');
    document.getElementById('otherTitle').textContent = name
}

function openModal() {
    document.getElementById('modal').style.display = 'flex'
}

function closeModal() {
    document.getElementById('modal').style.display = 'none'
}

async function addRequest(event) {
    event.preventDefault();

    const studentId = document.getElementById('studentId').value.trim();
    const studentName = document.getElementById('studentName').value.trim();
    const division = document.getElementById('division').value.trim();
    const applicationNo = document.getElementById('applicationNo').value.trim();
    const fromDate = document.getElementById('from').value.trim();
    const toDate = document.getElementById('to').value.trim();
    const time = document.getElementById('time').value.trim();
    const hour = document.getElementById('hour').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const purpose = document.getElementById('purpose').value.trim();
    const address = document.getElementById('address').value.trim();

    if (!studentId || !studentName || !fromDate || !toDate || !purpose || !address || !contact) {
        alert('Please fill all required fields: Student ID, Name, From, To, Purpose, Address, Contact');
        return;
    }

    const fmt = x => {
        let d = new Date(x + 'T00:00:00');
        return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear()
    };

    try {
        await window.submitOutpassRequest({
            studentId,
            studentName,
            division,
            applicationNo,
            from: fmt(fromDate),
            to: fmt(toDate),
            time: time || '—',
            hour: hour || 'Off Hour',
            contact,
            purpose: purpose || '—',
            address: address || '—',
            status: 'Pending'
        });

        document.getElementById('from').value = '';
        document.getElementById('to').value = '';
        document.getElementById('time').value = '';
        document.getElementById('purpose').value = '';
        document.getElementById('address').value = '';
        document.getElementById('contact').value = '9555049060';

        alert('Outpass request submitted successfully!');
        closeModal();
        if (currentRole === 'student') {
            show('homePage');
        }
    } catch (err) {
        console.error('Submit error:', err);
        alert('Could not submit request. Please try again.');
    }
}

let currentRole = null;

function selectRole(role) {
    if (role === 'admin') {
        const pin = prompt('Enter Warden PIN to access Approval view:');
        if (pin !== WARDEN_PIN) {
            alert('Incorrect PIN. Access denied.');
            return;
        }
    }
    currentRole = role;
    document.getElementById('welcomePage').style.display = 'none';
    document.getElementById('mainHeader').style.display = 'flex';
    document.getElementById('content').style.display = 'block';
    document.getElementById('footer').style.display = 'flex';

    if (role === 'admin') {
        document.getElementById('pageTitle').textContent = 'Outpass Approval';
        document.getElementById('studentIdDisplay').textContent = 'Yuvraj King - Approver';
        document.getElementById('blueBand').style.display = 'none';
        showAdminDashboard();
    } else {
        document.getElementById('pageTitle').textContent = 'Student Request Service';
        document.getElementById('studentIdDisplay').textContent = '▣ 2501730086';
        document.getElementById('blueBand').style.display = 'block';
        show('homePage');
    }
}

function showAdminDashboard() {
    ['homePage', 'gatePage', 'otherPage'].forEach(x => document.getElementById(x).style.display = 'none');
    document.getElementById('content').innerHTML = `
        <section class="page" style="padding: 40px 30px;">
            <div class="section-title" style="color: #171717;">Pending Approvals</div>
            <div class="admin-stats">
                <div class="stat-card">
                    <div class="stat-number">${data.length}</div>
                    <div class="stat-label">Total Requests</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${data.filter(r => r.status && r.status === 'Pending').length}</div>
                    <div class="stat-label">Pending Approval</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${data.filter(r => r.status && r.status === 'Approved').length}</div>
                    <div class="stat-label">Approved</div>
                </div>
            </div>
            <div class="admin-requests">
                ${data.map((r) => `
                    <article class="request-card admin-card">
                        <div class="fields">
                            <div class="field"><label>Student ID</label><b>${r.studentId || '—'}</b></div>
                            <div class="field"><label>From</label><b>${r.from}</b></div>
                            <div class="field"><label>To</label><b>${r.to}</b></div>
                            <div class="field full"><label>Purpose</label><b>${r.purpose}</b></div>
                            <div class="field full"><label>Address</label><b>${r.address}</b></div>
                            <div class="field full"><label>Contact</label><b>${r.contact}</b></div>
                        </div>
                        <div style="display:flex; gap:10px; margin-top:20px;">
                            <button class="approve-btn" onclick="approveRequest('${r.id}')">✓ Approve</button>
                            <button class="reject-btn" onclick="rejectRequest('${r.id}')">✗ Reject</button>
                        </div>
                        <div class="field full" style="margin-top:15px;">
                            <label>Status</label>
                            <b style="color: ${r.status && r.status === 'Approved' ? '#4caf50' : r.status && r.status === 'Pending' ? '#ff9800' : '#999'}">${r.status || 'Pending'}</b>
                        </div>
                    </article>
                `).join('')}
            </div>
        </section>
    `;
    document.getElementById('content').scrollTop = 0;
}

async function approveRequest(docId) {
    await window.updateRequestStatus(docId, "Approved");
    alert('Request approved successfully!');
}

async function rejectRequest(docId) {
    await window.updateRequestStatus(docId, "Rejected");
    alert('Request rejected.');
}

function goHome() {
    if (!currentRole) {
        document.getElementById('welcomePage').style.display = 'flex';
        document.getElementById('mainHeader').style.display = 'none';
        document.getElementById('content').style.display = 'none';
        document.getElementById('footer').style.display = 'none';
        return;
    }
    if (currentRole === 'admin') {
        showAdminDashboard();
    } else {
        show('homePage');
    }
}

window.renderOutpassRequests = function(requests) {
    data = requests;
    if (currentRole === 'admin') {
        showAdminDashboard();
    } else if (currentRole === 'student') {
        render();
    }
};

render();