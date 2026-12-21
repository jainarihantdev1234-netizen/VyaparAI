// Sales chart
function createSalesChart(weeklySales) {
    const salesChart = document.getElementById("salesChart");

    new Chart(salesChart, {
        type: "line",
        data: {
            labels: weeklySales.days,
            datasets: [{
                label: "Sales (₹)",
                data: weeklySales.values,
                borderColor: "#019AA4",
                backgroundColor: "rgba(1, 154, 164, 0.12)",
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true
        }
    });
}

// Hamburger menu
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function () {
    const isOpen = sidebar.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Logout
const logout = document.querySelector(".logout");

logout.addEventListener("click", function (event) {
    if (!confirm("Are you sure you want to logout?")) {
        event.preventDefault();
    } else {
        sessionStorage.removeItem("demoUser");
    }
});

// User profile
const user = JSON.parse(sessionStorage.getItem("demoUser"));

if (user) {
    document.getElementById("userName").textContent = user.name;
    document.getElementById("userRole").textContent = user.role;
}

// Generate AI insight cards
function displayInsights(insights) {
    const container = document.getElementById("insightsContainer");

    container.innerHTML = "";

    insights.forEach(insight => {
        const card = document.createElement("div");
        card.className = "insight";

        const title = document.createElement("h3");
        title.textContent = insight.title;

        const description = document.createElement("p");
        description.textContent = insight.description;

        card.appendChild(title);
        card.appendChild(description);

        container.appendChild(card);
    });
}

// Load dashboard data
async function loadDashboardData() {
    const loading = document.getElementById("loading");
    const errorMessage = document.getElementById("errorMessage");

    if (loading) {
        loading.style.display = "block";
    }

    try {
        const response = await fetch("dashboard-data.json");

        if (!response.ok) {
            throw new Error("Unable to load dashboard data");
        }

        const data = await response.json();

        document.getElementById("totalSales").textContent =
            "₹" + data.totalSales.toLocaleString("en-IN");

        document.getElementById("totalProducts").textContent =
            data.totalProducts;

        document.getElementById("lowStock").textContent =
            data.lowStock;

        document.getElementById("forecastSales").textContent =
            "₹" + data.forecastSales.toLocaleString("en-IN");

        displayInsights(data.insights);
        createSalesChart(data.weeklySales);

    } catch (error) {
        if (errorMessage) {
            errorMessage.textContent =
                "Unable to load dashboard data. Please try again.";
        }

        console.error(error);

    } finally {
        if (loading) {
            loading.style.display = "none";
        }
    }
}

// Execute when the page loads
loadDashboardData();