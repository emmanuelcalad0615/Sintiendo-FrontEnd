// Variables globales para los gráficos
let emotionChart, weeklyChart;
let currentChild = 'lucas';

// Variables para el sistema de notificaciones
let notifications = [];
let alertTimeout = null;

// Base de datos simulada (en un caso real, esto vendría de un backend)
let childrenData = {};

// Función para cargar datos desde la base de datos
async function loadChildrenData() {
    try {
        // En un entorno real, esto sería una llamada a una API
        // Simulamos una llamada a la base de datos
        const response = await fetch('/api/children/statistics', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + getAuthToken() // Token de autenticación
            }
        });
        
        if (!response.ok) {
            throw new Error('Error al cargar los datos');
        }
        
        const data = await response.json();
        childrenData = data;
        
        // Inicializar la interfaz con los datos cargados
        initializeInterface();
        
    } catch (error) {
        console.error('Error cargando datos:', error);
        // En caso de error, cargar datos de ejemplo
        loadSampleData();
        initializeInterface();
    }
}

// Función para obtener datos de ejemplo (solo para desarrollo)
function loadSampleData() {
    childrenData = {
        lucas: {
            id: 1,
            name: "Lucas Martínez",
            age: 8,
            emotions: {
                happy: 35,
                sad: 20,
                bored: 15,
                excited: 30
            },
            weeklyData: {
                labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
                happy: [4, 3, 5, 6, 4, 7, 5],
                sad: [2, 3, 1, 2, 1, 0, 1],
                bored: [1, 2, 1, 0, 2, 1, 1],
                excited: [3, 2, 3, 2, 3, 2, 4]
            },
            lastUpdate: "2024-01-15T10:30:00Z"
        },
        sofia: {
            id: 2,
            name: "Sofía García",
            age: 7,
            emotions: {
                happy: 25,
                sad: 15,
                bored: 30,
                excited: 30
            },
            weeklyData: {
                labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
                happy: [3, 4, 2, 3, 5, 4, 3],
                sad: [1, 0, 2, 1, 0, 1, 2],
                bored: [4, 5, 6, 4, 3, 2, 4],
                excited: [2, 1, 0, 2, 2, 3, 1]
            },
            lastUpdate: "2024-01-15T09:15:00Z"
        },
        mateo: {
            id: 3,
            name: "Mateo Rodríguez",
            age: 9,
            emotions: {
                happy: 40,
                sad: 10,
                bored: 20,
                excited: 30
            },
            weeklyData: {
                labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
                happy: [5, 6, 4, 7, 5, 8, 6],
                sad: [1, 0, 2, 1, 0, 0, 1],
                bored: [2, 3, 2, 1, 3, 1, 2],
                excited: [2, 1, 2, 1, 2, 1, 1]
            },
            lastUpdate: "2024-01-14T16:45:00Z"
        },
        valentina: {
            id: 4,
            name: "Valentina López",
            age: 8,
            emotions: {
                happy: 20,
                sad: 25,
                bored: 25,
                excited: 30
            },
            weeklyData: {
                labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
                happy: [2, 3, 1, 2, 4, 3, 2],
                sad: [3, 4, 5, 3, 2, 1, 3],
                bored: [3, 2, 3, 4, 2, 3, 2],
                excited: [2, 1, 1, 1, 2, 3, 3]
            },
            lastUpdate: "2024-01-15T11:20:00Z"
        },
        diego: {
            id: 5,
            name: "Diego Hernández",
            age: 7,
            emotions: {
                happy: 45,
                sad: 5,
                bored: 10,
                excited: 40
            },
            weeklyData: {
                labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
                happy: [6, 7, 5, 8, 6, 9, 7],
                sad: [0, 1, 0, 0, 1, 0, 0],
                bored: [1, 0, 2, 1, 0, 1, 1],
                excited: [3, 2, 3, 1, 3, 0, 2]
            },
            lastUpdate: "2024-01-15T14:10:00Z"
        },
        isabella: {
            id: 6,
            name: "Isabella Pérez",
            age: 8,
            emotions: {
                happy: 30,
                sad: 20,
                bored: 10,
                excited: 40
            },
            weeklyData: {
                labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
                happy: [4, 3, 5, 4, 6, 5, 4],
                sad: [2, 3, 1, 2, 1, 2, 1],
                bored: [1, 1, 0, 1, 0, 1, 0],
                excited: [3, 3, 4, 3, 3, 2, 5]
            },
            lastUpdate: "2024-01-14T18:30:00Z"
        }
    };
}

// Función para obtener token de autenticación (simulada)
function getAuthToken() {
    // En un caso real, esto vendría de localStorage o cookies
    return 'mock-auth-token';
}

// Función para inicializar la interfaz
function initializeInterface() {
    // Verificar que hay datos cargados
    if (Object.keys(childrenData).length === 0) {
        console.error('No hay datos disponibles');
        return;
    }
    
    // Inicializar gráficos
    initializeCharts();
    updateDominantEmotion();
    updatePercentages();
    
    // Verificar emociones negativas al cargar
    checkNegativeEmotions(childrenData[currentChild]);
    
    // Actualizar timestamp de última actualización
    updateLastUpdateTime();
}

// Función para actualizar el tiempo de última actualización
function updateLastUpdateTime() {
    const childData = childrenData[currentChild];
    if (childData && childData.lastUpdate) {
        const lastUpdateElement = document.getElementById('lastUpdateTime');
        if (lastUpdateElement) {
            const updateTime = new Date(childData.lastUpdate);
            const now = new Date();
            const diffMs = now - updateTime;
            const diffMins = Math.floor(diffMs / 60000);
            
            if (diffMins < 1) {
                lastUpdateElement.textContent = 'Actualizado hace un momento';
            } else if (diffMins < 60) {
                lastUpdateElement.textContent = `Actualizado hace ${diffMins} minutos`;
            } else {
                const diffHours = Math.floor(diffMins / 60);
                lastUpdateElement.textContent = `Actualizado hace ${diffHours} horas`;
            }
        }
    }
}

// Función para inicializar los gráficos
function initializeCharts() {
    // Destruir gráficos existentes si los hay
    if (emotionChart) emotionChart.destroy();
    if (weeklyChart) weeklyChart.destroy();
    
    const childData = childrenData[currentChild];
    if (!childData) return;
    
    // Gráfico circular de emociones
    const emotionCtx = document.getElementById('emotionChart').getContext('2d');
    emotionChart = new Chart(emotionCtx, {
        type: 'doughnut',
        data: {
            labels: ['Felicidad', 'Tristeza', 'Aburrimiento', 'Emoción'],
            datasets: [{
                data: [
                    childData.emotions.happy,
                    childData.emotions.sad,
                    childData.emotions.bored,
                    childData.emotions.excited
                ],
                backgroundColor: [
                    '#F59E0B',
                    '#3B82F6',
                    '#10B981',
                    '#EC4899'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.raw}%`;
                        }
                    }
                }
            },
            cutout: '60%'
        }
    });
    
    // Gráfico de evolución semanal
    const weeklyCtx = document.getElementById('weeklyChart').getContext('2d');
    weeklyChart = new Chart(weeklyCtx, {
        type: 'line',
        data: {
            labels: childData.weeklyData.labels,
            datasets: [
                {
                    label: 'Felicidad',
                    data: childData.weeklyData.happy,
                    borderColor: '#F59E0B',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Tristeza',
                    data: childData.weeklyData.sad,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Aburrimiento',
                    data: childData.weeklyData.bored,
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Emoción',
                    data: childData.weeklyData.excited,
                    borderColor: '#EC4899',
                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        padding: 15,
                        usePointStyle: true
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Cantidad de registros'
                    }
                }
            }
        }
    });
}

// Función para actualizar la emoción dominante
function updateDominantEmotion() {
    const childData = childrenData[currentChild];
    if (!childData) return;
    
    const emotions = childData.emotions;
    
    // Encontrar la emoción con el porcentaje más alto
    let dominantEmotion = 'happy';
    let maxPercent = emotions.happy;
    
    if (emotions.sad > maxPercent) {
        dominantEmotion = 'sad';
        maxPercent = emotions.sad;
    }
    if (emotions.bored > maxPercent) {
        dominantEmotion = 'bored';
        maxPercent = emotions.bored;
    }
    if (emotions.excited > maxPercent) {
        dominantEmotion = 'excited';
        maxPercent = emotions.excited;
    }
    
    // Actualizar la interfaz
    const dominantIcon = document.getElementById('dominantIcon');
    const dominantName = document.getElementById('dominantName');
    
    if (dominantIcon && dominantName) {
        switch(dominantEmotion) {
            case 'happy':
                dominantIcon.textContent = '😊';
                dominantName.textContent = 'Felicidad';
                break;
            case 'sad':
                dominantIcon.textContent = '😢';
                dominantName.textContent = 'Tristeza';
                break;
            case 'bored':
                dominantIcon.textContent = '😴';
                dominantName.textContent = 'Aburrimiento';
                break;
            case 'excited':
                dominantIcon.textContent = '🎉';
                dominantName.textContent = 'Emoción';
                break;
        }
    }
}

// Función para actualizar los porcentajes
function updatePercentages() {
    const childData = childrenData[currentChild];
    if (!childData) return;
    
    const happyPercent = document.getElementById('happyPercent');
    const sadPercent = document.getElementById('sadPercent');
    const boredPercent = document.getElementById('boredPercent');
    const excitedPercent = document.getElementById('excitedPercent');
    
    if (happyPercent) happyPercent.textContent = childData.emotions.happy + '%';
    if (sadPercent) sadPercent.textContent = childData.emotions.sad + '%';
    if (boredPercent) boredPercent.textContent = childData.emotions.bored + '%';
    if (excitedPercent) excitedPercent.textContent = childData.emotions.excited + '%';
}

// Función para cambiar de niño
function changeChild(childId) {
    currentChild = childId;
    const childData = childrenData[childId];
    
    if (!childData) {
        console.error('Datos del niño no encontrados:', childId);
        return;
    }
    
    // Actualizar el texto del dropdown
    document.getElementById('selectedChild').textContent = childData.name;
    
    // Actualizar elementos activos en la lista
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`.dropdown-item[data-child="${childId}"]`).classList.add('active');
    
    // Actualizar gráficos y datos
    initializeCharts();
    updateDominantEmotion();
    updatePercentages();
    
    // Verificar si hay emociones negativas
    checkNegativeEmotions(childData);
    
    // Actualizar timestamp
    updateLastUpdateTime();
    
    // Cerrar el dropdown
    closeDropdown();
}

// Función para verificar emociones negativas
function checkNegativeEmotions(childData) {
    if (!childData || !childData.weeklyData) return;
    
    // Consideramos "tristeza" y "aburrimiento" como emociones negativas
    const negativeEmotions = childData.weeklyData.sad.concat(childData.weeklyData.bored);
    const totalNegative = negativeEmotions.reduce((sum, value) => sum + value, 0);
    
    // Si hay 3 o más emociones negativas en la semana
    if (totalNegative >= 3) {
        // Crear alerta
        createAlert(childData.name, totalNegative);
        
        // Enviar correo electrónico
        sendEmailAlert(childData.name, totalNegative);
        
        // Agregar notificación
        addNotification(childData.name, totalNegative);
    }
}

// Función para crear alerta visual
function createAlert(childName, negativeCount) {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;
    
    // Crear elemento de alerta
    const alertElement = document.createElement('div');
    alertElement.className = 'alert warning';
    alertElement.innerHTML = `
        <div class="alert-icon">⚠️</div>
        <div class="alert-content">
            <div class="alert-title">Alerta de Emociones Negativas</div>
            <div class="alert-message">
                ${childName} ha registrado ${negativeCount} emociones negativas (tristeza/aburrimiento) esta semana.
            </div>
        </div>
        <button class="alert-close">&times;</button>
    `;
    
    // Agregar al contenedor
    alertContainer.appendChild(alertElement);
    
    // Configurar cierre de alerta
    const closeBtn = alertElement.querySelector('.alert-close');
    closeBtn.addEventListener('click', () => {
        alertElement.remove();
    });
    
    // Eliminar alerta después de 10 segundos
    setTimeout(() => {
        if (alertElement.parentNode) {
            alertElement.remove();
        }
    }, 10000);
}

// Función para enviar alerta por correo
async function sendEmailAlert(childName, negativeCount) {
    try {
        // En un entorno real, esto se conectaría a un servidor
        const response = await fetch('/api/alerts/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + getAuthToken()
            },
            body: JSON.stringify({
                childName: childName,
                negativeCount: negativeCount,
                type: 'negative_emotions',
                timestamp: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            console.log('Alerta por correo enviada correctamente');
        } else {
            console.error('Error al enviar alerta por correo');
        }
    } catch (error) {
        console.error('Error enviando alerta por correo:', error);
    }
}

// Función para agregar notificación
function addNotification(childName, negativeCount) {
    const notification = {
        id: Date.now(),
        type: 'negative_emotions',
        childName: childName,
        negativeCount: negativeCount,
        timestamp: new Date(),
        read: false
    };
    
    // Agregar a la lista de notificaciones
    notifications.unshift(notification);
    
    // Actualizar interfaz de notificaciones
    updateNotificationUI();
}

// Función para actualizar la interfaz de notificaciones
function updateNotificationUI() {
    const notificationList = document.getElementById('notificationList');
    const notificationBadge = document.getElementById('notificationBadge');
    
    if (!notificationList || !notificationBadge) return;
    
    // Contar notificaciones no leídas
    const unreadCount = notifications.filter(n => !n.read).length;
    
    // Actualizar badge
    if (unreadCount > 0) {
        notificationBadge.textContent = unreadCount;
        notificationBadge.style.display = 'flex';
    } else {
        notificationBadge.style.display = 'none';
    }
    
    // Actualizar lista de notificaciones
    if (notifications.length === 0) {
        notificationList.innerHTML = '<div class="notification-empty">No hay notificaciones</div>';
        return;
    }
    
    notificationList.innerHTML = '';
    
    notifications.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification-item ${notification.read ? '' : 'unread'}`;
        notificationElement.dataset.id = notification.id;
        
        const timeAgo = getTimeAgo(notification.timestamp);
        
        notificationElement.innerHTML = `
            <div class="notification-time">${timeAgo}</div>
            <div class="notification-text">
                <strong>${notification.childName}</strong> ha registrado ${notification.negativeCount} emociones negativas esta semana.
            </div>
        `;
        
        notificationElement.addEventListener('click', () => {
            markNotificationAsRead(notification.id);
        });
        
        notificationList.appendChild(notificationElement);
    });
}

// Función para marcar notificación como leída
function markNotificationAsRead(id) {
    const notification = notifications.find(n => n.id === id);
    if (notification) {
        notification.read = true;
        updateNotificationUI();
    }
}

// Función para limpiar todas las notificaciones
function clearAllNotifications() {
    notifications = [];
    updateNotificationUI();
}

// Función para calcular "hace cuánto tiempo"
function getTimeAgo(timestamp) {
    const now = new Date();
    const diffMs = now - timestamp;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
    if (diffHours < 24) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
    return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
}

// Funciones para manejar el dropdown
function toggleDropdown() {
    const dropdownList = document.getElementById('dropdownList');
    const dropdownHeader = document.getElementById('dropdownHeader');
    
    if (dropdownList && dropdownHeader) {
        dropdownList.classList.toggle('show');
        dropdownHeader.classList.toggle('active');
    }
}

function closeDropdown() {
    const dropdownList = document.getElementById('dropdownList');
    const dropdownHeader = document.getElementById('dropdownHeader');
    
    if (dropdownList && dropdownHeader) {
        dropdownList.classList.remove('show');
        dropdownHeader.classList.remove('active');
    }
}

// Función para alternar el panel de notificaciones
function toggleNotificationPanel() {
    const panel = document.getElementById('notificationPanel');
    if (panel) {
        panel.classList.toggle('show');
    }
}

// Función para actualizar datos en tiempo real
async function refreshData() {
    try {
        await loadChildrenData();
        showNotification('Datos actualizados correctamente', 'success');
    } catch (error) {
        console.error('Error actualizando datos:', error);
        showNotification('Error al actualizar datos', 'error');
    }
}

// Función para mostrar notificaciones del sistema
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert ${type}`;
    notification.innerHTML = `
        <div class="alert-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</div>
        <div class="alert-content">
            <div class="alert-message">${message}</div>
        </div>
        <button class="alert-close">&times;</button>
    `;
    
    const alertContainer = document.getElementById('alertContainer');
    if (alertContainer) {
        alertContainer.appendChild(notification);
        
        const closeBtn = notification.querySelector('.alert-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Función para navegar al panel principal
function navigateToAdminPanel() {
    try {
        // Mostrar estado de carga
        const dashboardBtn = document.querySelector('.btn-dashboard[href="admin.html"]');
        if (dashboardBtn) {
            dashboardBtn.classList.add('navigation-loading');
            dashboardBtn.innerHTML = '🔄 Cargando...';
        }
        
        // Simular carga (en un caso real, esto sería una navegación inmediata)
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 500);
        
    } catch (error) {
        console.error('Error en la navegación:', error);
        // En caso de error, navegar directamente
        window.location.href = 'admin.html';
    }
}

// Función para verificar si existe la página de administrador
async function checkAdminPageExists() {
    try {
        const response = await fetch('admin.html', { method: 'HEAD' });
        return response.ok;
    } catch (error) {
        console.warn('No se pudo verificar la página admin.html:', error);
        return true; // Asumir que existe
    }
}

// Función para configurar navegación
function setupNavigation() {
    const dashboardBtns = document.querySelectorAll('.btn-dashboard[href="admin.html"]');
    
    dashboardBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            navigateToAdminPanel();
        });
    });
    
    // También configurar el botón de historial si existe
    const historyBtn = document.querySelector('.btn-history');
    if (historyBtn) {
        historyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'historial.html';
        });
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Cargar datos desde la base de datos
    loadChildrenData();
    
    // Configurar navegación
    setupNavigation();
    
    // Agregar event listeners al dropdown
    document.getElementById('dropdownHeader').addEventListener('click', toggleDropdown);
    
    // Agregar event listeners a los items del dropdown
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            changeChild(this.dataset.child);
        });
    });
    
    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', function(event) {
        const dropdown = document.querySelector('.child-dropdown');
        if (!dropdown.contains(event.target)) {
            closeDropdown();
        }
        
        // Cerrar panel de notificaciones si se hace clic fuera
        const notificationPanel = document.getElementById('notificationPanel');
        const notificationBtn = document.getElementById('notificationBtn');
        if (!notificationPanel.contains(event.target) && !notificationBtn.contains(event.target)) {
            notificationPanel.classList.remove('show');
        }
    });
    
    // Event listeners para notificaciones
    document.getElementById('notificationBtn').addEventListener('click', toggleNotificationPanel);
    document.getElementById('clearNotifications').addEventListener('click', clearAllNotifications);
    
    // Botón de actualizar datos
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshData);
    }
    
    // Actualizar datos automáticamente cada 5 minutos
    setInterval(refreshData, 5 * 60 * 1000);
    
    console.log('Sistema de estadísticas cargado correctamente');
});