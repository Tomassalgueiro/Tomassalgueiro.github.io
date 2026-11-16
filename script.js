const tabButtons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

function activeTab(targetId) {
	tabButtons.forEach((btn) => {
		const isMatch = btn.dataset.target === targetId;
		btn.classList.toggle('active', isMatch);
		btn.setAttribute('aria-selected', isMatch);
	});

	panels.forEach((panel) => {
		panel.classList.toggle('active', panel.id === targetId);
	});
}

tabButtons.forEach((button) => {
	button.addEventListener('click', () => {
		const targetId = button.dataset.target;
		activeTab(targetId);

		history.replaceState(null, '', `#${targetId}`);
	});
});

const initialHash = window.location.hash.slice(1);
if (initialHash && document.getElementById(initialHash)) {
	activeTab(initialHash);
}

function calculateAge () {
    birthDate = new Date(2005, 11, 20);
    otherDate = new Date();

    var years = (otherDate.getFullYear() - birthDate.getFullYear());

    if (otherDate.getMonth() < birthDate.getMonth() ||
        otherDate.getMonth() == birthDate.getMonth() && otherDate.getDate() < birthDate.getDate()) {
        years--;
    }

    document.getElementById("age").textContent = years;
}

calculateAge();
