const hostelData = {
    boys: [
        { 
            name: "Vivekanand Bhavan (VKB)", 
            desc: "Boys Hostel. Single, Double & Triple seated rooms available.", 
            img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&q=80", 
            facilities: ["Bed, Table, Chair", "Internet", "Hot Water"], 
            status: "Available", 
            rooms: ["Single", "Double", "Triple"] 
        },
        { 
            name: "Ramakrishna Bhavan (RKB)", 
            desc: "Boys Hostel. Spacious rooms with necessary amenities.", 
            img: "https://images.unsplash.com/photo-1512918760532-3ed64f0b9ceb?w=500&q=80", 
            facilities: ["Electricity", "Almirah", "Internet"], 
            status: "Available", 
            rooms: ["Double", "Triple", "Four Seater"] 
        },
        { 
            name: "Dayanand Bhavan (DNB)", 
            desc: "Boys Hostel. Located near the sports complex.", 
            img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=500&q=80", 
            facilities: ["Hot Water", "Bed, Table", "24/7 Power"], 
            status: "Available", 
            rooms: ["Double", "Triple"] 
        },
        { 
            name: "Chanakya Bhavan (CKB)", 
            desc: "Boys Hostel. Quiet environment for study.", 
            img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&q=80", 
            facilities: ["Internet", "Almirah", "Hot Water"], 
            status: "Limited", 
            rooms: ["Single", "Double"] 
        },
        { 
            name: "Aurobindo Bhavan (ABB)", 
            desc: "Boys Hostel. Premium facilities available.", 
            img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=500&q=80", 
            facilities: ["Internet", "Hot Water", "Power Backup"], 
            status: "Full", 
            rooms: ["Single", "Double"] 
        }
    ],
    girls: [
        { 
            name: "Vidushi Bhavan (Block A)", 
            desc: "Girls Hostel. Safe and secure environment.", 
            img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&q=80", 
            facilities: ["Bed, Table, Chair", "Internet", "Hot Water"], 
            status: "Available", 
            rooms: ["Single", "Double", "Triple"] 
        },
        { 
            name: "Block B", 
            desc: "Girls Hostel. Central courtyard view.", 
            img: "https://images.unsplash.com/photo-1512918760532-3ed64f0b9ceb?w=500&q=80", 
            facilities: ["Almirah", "Electricity", "Internet"], 
            status: "Available", 
            rooms: ["Double", "Triple", "Four Seater"] 
        },
        { 
            name: "Block C", 
            desc: "Girls Hostel. Newly renovated wing.", 
            img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&q=80", 
            facilities: ["Attached Bath", "Hot Water", "Internet"], 
            status: "Limited", 
            rooms: ["Single", "Double"] 
        }
    ]
};

/* --- Functions for Index.html --- */
function showHostelData(type) {
    const container = document.getElementById('results-area');
    const grid = document.getElementById('dynamic-grid');
    const title = document.getElementById('result-title');
    
    // Safety check if we are on the home page
    if (!container || !grid) return;

    container.classList.add('visible');
    title.innerText = type === 'boys' ? "Boys Hostel Accommodations" : "Girls Hostel Accommodations";
    grid.innerHTML = "";

    hostelData[type].forEach(block => {
        let tagsHtml = block.facilities.map(fac => `<span style="background:#eee; padding:3px 6px; font-size:11px; border-radius:3px; margin-right:5px; display:inline-block; margin-bottom:4px;">${fac}</span>`).join('');
        const cardHTML = `
            <div class="room-card">
                <img src="${block.img}" alt="Hostel Room">
                <div class="card-content">
                    <h3>${block.name}</h3>
                    <p style="font-size:13px; color:#555; margin-bottom:10px;">${block.desc}</p>
                    <div style="margin-bottom:10px;">${tagsHtml}</div>
                    <span class="status-badge">${block.status}</span>
                </div>
            </div>`;
        grid.innerHTML += cardHTML;
    });
    container.scrollIntoView({ behavior: 'smooth' });
}

/* --- Functions for Application.html --- */
function updateFormBlocks() {
    const typeSelect = document.getElementById('hostelType');
    const blockSelect = document.getElementById('blockSelect');
    const roomSelect = document.getElementById('roomSelect');
    
    if (!typeSelect || !blockSelect) return;

    const type = typeSelect.value;
    
    blockSelect.innerHTML = '<option value="">-- Select Block --</option>';
    roomSelect.innerHTML = '<option value="">-- Select Block First --</option>';

    if (type && hostelData[type]) {
        hostelData[type].forEach(block => {
            let option = document.createElement("option");
            option.text = block.name;
            option.value = block.name;
            blockSelect.add(option);
        });
    }
}

function updateRoomTypes() {
    const type = document.getElementById('hostelType').value;
    const selectedBlockName = document.getElementById('blockSelect').value;
    const roomSelect = document.getElementById('roomSelect');

    if (!roomSelect) return;

    roomSelect.innerHTML = '<option value="">-- Select Room Type --</option>';

    if (type && selectedBlockName) {
        const blockData = hostelData[type].find(b => b.name === selectedBlockName);
        if (blockData && blockData.rooms) {
            blockData.rooms.forEach(room => {
                let option = document.createElement("option");
                option.text = room;
                option.value = room;
                roomSelect.add(option);
            });
        }
    }
}

function submitForm() {
    const name = document.getElementById('name').value;
    const block = document.getElementById('blockSelect').value;
    const room = document.getElementById('roomSelect').value;

    if(name && block && room) {
        const successDiv = document.getElementById('success-msg');
        if (successDiv) {
            successDiv.style.display = 'block';
            successDiv.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        alert("Please complete all fields.");
    }
}