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
let data = JSON.parse(localStorage.getItem('studentRequests') || 'null') || sample;

function render() {
    document.getElementById('requests').innerHTML = data.map((r, i) => `<article class="request-card"><div class="fields">
<div class="field"><label>From</label><b>${r.from}</b></div><div class="field"><label>To</label><b>${r.to}</b></div><div class="field"><label>Time</label><b>${r.time}</b></div>
<div class="field"><label>Hour Type</label><b>${r.hour}</b></div><div class="field"><label>Contact</label><b>${r.contact}</b></div><div class="field"><label>Gate Pass</label><b>${r.pass||'—'}</b></div>
<div class="field full"><label>Purpose</label><b>${r.purpose}</b></div><div class="field full"><label>Address</label><b>${r.address}</b></div><div class="field full"><label>Status</label><b>${r.status||'Submitted - awaiting approval'}</b></div>
</div><div class="actions"><button class="print" onclick="window.print()" title="Print">▣</button><button onclick="editRequest(${i})" title="Edit">▧</button><button onclick="deleteRequest(${i})" title="Delete">▤</button></div></article>`).join('')
}

function show(id) {
    ['homePage', 'gatePage', 'otherPage'].forEach(x => document.getElementById(x).style.display = x === id ? 'block' : 'none');
    document.getElementById('content').scrollTop = 0;
    document.getElementById('blueBand').style.display = id === 'otherPage' ? 'none' : 'block';
    document.getElementById('homeNav').classList.toggle('active', id === 'homePage')
}

function goHome() {
    show('homePage')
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

function addRequest() {
    let f = document.getElementById('from').value,
        t = document.getElementById('to').value;
    if (!f || !t) {
        alert('Please select From and To dates');
        return
    }
    const fmt = x => {
        let d = new Date(x + 'T00:00:00');
        return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear()
    };
    data.unshift({
        from: fmt(f),
        to: fmt(t),
        time: document.getElementById('time').value || '—',
        hour: document.getElementById('hour').value,
        contact: document.getElementById('contact').value,
        pass: '—',
        purpose: document.getElementById('purpose').value || '—',
        address: document.getElementById('address').value || '—',
        status: 'Submitted - awaiting approval'
    });
    save();
    render();
    closeModal()
}

function deleteRequest(i) {
    if (confirm('Delete this request?')) {
        data.splice(i, 1);
        save();
        render()
    }
}

function editRequest(i) {
    alert('Demo UI: editing can be added next.')
}

function save() {
    localStorage.setItem('studentRequests', JSON.stringify(data))
}

let currentRole = null;

function selectRole(role) {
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
        document.getElementById('studentIdDisplay').textContent = '▣ &nbsp;2501730086';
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
                    <div class="stat-number">${data.filter(r => r.status && r.status.includes('Pending')).length}</div>
                    <div class="stat-label">Pending Approval</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${data.filter(r => r.status && r.status.includes('Approved')).length}</div>
                    <div class="stat-label">Approved</div>
                </div>
            </div>
            <div class="admin-requests">
                ${data.map((r, i) => `
                    <article class="request-card admin-card">
                        <div class="fields">
                            <div class="field"><label>Student ID</label><b>2501730086</b></div>
                            <div class="field"><label>From</label><b>${r.from}</b></div>
                            <div class="field"><label>To</label><b>${r.to}</b></div>
                            <div class="field full"><label>Purpose</label><b>${r.purpose}</b></div>
                            <div class="field full"><label>Address</label><b>${r.address}</b></div>
                            <div class="field full"><label>Contact</label><b>${r.contact}</b></div>
                        </div>
                        <div style="display:flex; gap:10px; margin-top:20px;">
                            <button class="approve-btn" onclick="approveRequest(${i})">✓ Approve</button>
                            <button class="reject-btn" onclick="rejectRequest(${i})">✗ Reject</button>
                        </div>
                        <div class="field full" style="margin-top:15px;">
                            <label>Status</label>
                            <b style="color: ${r.status && r.status.includes('Approved') ? '#4caf50' : r.status && r.status.includes('Pending') ? '#ff9800' : '#999'}">${r.status || 'Pending'}</b>
                        </div>
                    </article>
                `).join('')}
            </div>
        </section>
    `;
    document.getElementById('content').scrollTop = 0;
}

function approveRequest(i) {
    data[i].status = 'Approved by Yuvraj King - Level 1 Warden';
    save();
    showAdminDashboard();
    alert('Request approved successfully!');
}

function rejectRequest(i) {
    data[i].status = 'Rejected by Yuvraj King';
    save();
    showAdminDashboard();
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

render();