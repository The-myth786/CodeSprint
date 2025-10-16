const membersContainer = document.getElementById('membersContainer');
const teamSizeSelect = document.getElementById('teamSize');

const colors = ['gray', 'pink', 'red', 'green', 'blue']; // gray first like top image

function createMemberForm(index, color, reverse = false) {
  const reverseClass = reverse ? 'reverse' : '';
  return `
  <div class="team-member ${reverseClass}" id="member${index}">
    <div class="image-box ${color}"></div>
    <div>
      <h3>Team Member ${index}</h3>
      <div class="form-fields">
        <input type="text" placeholder="First Name" required>
        <input type="text" placeholder="Last Name" required>
        <input type="email" placeholder="Email" required>
        <input type="text" placeholder="Phone Number" required>
        <input type="text" placeholder="Institution Name" required>
        <input type="text" placeholder="Education Type" required>
        <input type="text" placeholder="Graduation Year (eg: 2026)" required>
        <input type="text" placeholder="Github (optional)">
        <input type="text" placeholder="LinkedIn (optional)">
      </div>
    </div>
  </div>`;
}

function renderMembers() {
  const teamSize = parseInt(teamSizeSelect.value);
  membersContainer.innerHTML = '';
  for (let i = 1; i <= teamSize; i++) {
    const reverse = i % 2 === 0; // every second one reversed
    membersContainer.innerHTML += createMemberForm(i, colors[i], reverse);
  }
}

teamSizeSelect.addEventListener('change', renderMembers);
renderMembers(); // Default render

const submitBtn = document.querySelector('button[type="submit"]');
submitBtn.addEventListener('click', async (e) => {
  e.preventDefault();

  const teamName = document.getElementById('teamName').value.trim();
  const teamSize = parseInt(document.getElementById('teamSize').value);
  const members = [];
  let hasEmptyField = false;

  if (!teamName) {
    alert('Please enter the team name.');
    return;
  }

  for (let i = 1; i <= teamSize; i++) {
    const memberDiv = document.getElementById(`member${i}`);
    const inputs = memberDiv.querySelectorAll('input');
    const memberData = {};
    // Check required fields (first 7 inputs)
    for (let idx = 0; idx < 7; idx++) {
      if (!inputs[idx].value.trim()) {
        hasEmptyField = true;
        inputs[idx].style.borderColor = 'red';
      } else {
        inputs[idx].style.borderColor = '';
      }
      memberData[`field${idx + 1}`] = inputs[idx].value.trim();
    }
    // Optional fields
    memberData['field8'] = inputs[7].value.trim();
    memberData['field9'] = inputs[8].value.trim();
    members.push(memberData);
  }

  if (hasEmptyField) {
    alert('Please fill all required fields for each team member.');
    return;
  }

  const response = await fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ teamName, teamSize, members })
  });

  const data = await response.json();
  alert(data.message);
});



