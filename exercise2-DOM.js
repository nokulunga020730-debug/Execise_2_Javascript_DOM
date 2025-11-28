// Task 1: Update Name
document.querySelector("#updateNameBtn").addEventListener("click", function () {
    const newName = prompt("Enter a new name:");
    if (newName) {
        document.querySelector("#profileName").textContent = newName;
    }
});

// Task 1: Update Role
document.querySelector("#updateRoleBtn").addEventListener("click", function () {
    const newRole = prompt("Enter a new role:");
    if (newRole) {
        document.querySelector("#profileRole").textContent = newRole;
    }
});

// Task 2: Toggle Active Status
document.querySelector("#toggleStatusBtn").addEventListener("click", function () {
    document.querySelector("#profileCard").classList.toggle("active-status");
});

// Task 3: Change Profile Image (Bonus)
document.querySelector("#changeImageBtn")?.addEventListener("click", function () {
    const newImage = prompt("Enter a new image URL:");
    if (newImage) {
        document.querySelector("#profileImage").src = newImage;
    }
});
