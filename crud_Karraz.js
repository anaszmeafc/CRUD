let users = [];
let editingUserId = null;

window.addEventListener('load', function() {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
        updateDashboard();
        renderUserTable();
    }
});

function saveToLocalStorage() {
    localStorage.setItem('users', JSON.stringify(users));
}

function showView(viewName) {
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));
    document.getElementById(viewName).classList.add('active');
    
    if (viewName === 'user-list') {
        renderUserTable();
    } else if (viewName === 'add-user') {
        resetForm();
    }
}

function updateDashboard() {
    document.getElementById('totalUsers').textContent = users.length;
}

function resetForm() {
    document.getElementById('userForm').reset();
    editingUserId = null;
    document.getElementById('submitBtn').textContent = 'Inscription';
    clearErrors();
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => el.textContent = '');
    
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.classList.remove('error'));
}

function validateForm() {
    clearErrors();
    let isValid = true;

    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value.trim();
    const identifier = document.getElementById('identifier').value.trim();

    if (name === '') {
        document.getElementById('nameError').textContent = 'Le nom est requis';
        document.getElementById('name').classList.add('error');
        isValid = false;
    }

    if (age === '' || age < 1 || age > 120) {
        document.getElementById('ageError').textContent = 'Veuillez entrer un âge valide';
        document.getElementById('age').classList.add('error');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '' || !emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Veuillez entrer un email valide';
        document.getElementById('email').classList.add('error');
        isValid = false;
    }

    if (identifier === '') {
        document.getElementById('identifierError').textContent = 'L\'identifiant est requis';
        document.getElementById('identifier').classList.add('error');
        isValid = false;
    } else {
        const existingUser = users.find(u => u.identifier === identifier && u.id !== editingUserId);
        if (existingUser) {
            document.getElementById('identifierError').textContent = 'Cet identifiant existe déjà';
            document.getElementById('identifier').classList.add('error');
            isValid = false;
        }
    }

    return isValid;
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('userForm').addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const name = document.getElementById('name').value.trim();
        const age = parseInt(document.getElementById('age').value);
        const email = document.getElementById('email').value.trim();
        const identifier = document.getElementById('identifier').value.trim();

        if (editingUserId !== null) {
            const userIndex = users.findIndex(u => u.id === editingUserId);
            if (userIndex !== -1) {
                users[userIndex] = {
                    id: editingUserId,
                    name: name,
                    age: age,
                    email: email,
                    identifier: identifier
                };
            }
        } else {
            const newUser = {
                id: Date.now(),
                name: name,
                age: age,
                email: email,
                identifier: identifier
            };
            users.push(newUser);
        }

        saveToLocalStorage();
        updateDashboard();
        resetForm();
        alert(editingUserId ? 'Utilisateur modifié avec succès!' : 'Inscription réussie!');
        editingUserId = null;
    });
});

function renderUserTable() {
    const tbody = document.getElementById('userTableBody');
    tbody.innerHTML = '';

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-message">Aucun utilisateur inscrit</td></tr>';
        return;
    }

    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.age}</td>
            <td>${user.email}</td>
            <td>${user.identifier}</td>
            <td>
                <button class="btn-warning" onclick="editUser(${user.id})">Éditer</button>
                <button class="btn-danger" onclick="deleteUser(${user.id})">Supprimer</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        editingUserId = userId;
        document.getElementById('name').value = user.name;
        document.getElementById('age').value = user.age;
        document.getElementById('email').value = user.email;
        document.getElementById('identifier').value = user.identifier;
        document.getElementById('submitBtn').textContent = 'Modifier';
        showView('add-user');
    }
}

function deleteUser(userId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur?')) {
        users = users.filter(u => u.id !== userId);
        saveToLocalStorage();
        updateDashboard();
        renderUserTable();
        alert('Utilisateur supprimé avec succès!');
    }
}