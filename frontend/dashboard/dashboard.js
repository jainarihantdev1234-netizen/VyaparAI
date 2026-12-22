// ==========================================
// 1. SALES CHART
// ==========================================

function createSalesChart(weeklySales) {

    const salesChart = document.getElementById("salesChart");

    const dates = weeklySales.map(day => day.sale_date);

    const sales = weeklySales.map(day => day.total_sales);

    new Chart(salesChart, {

        type: "line",

        data: {

            labels: dates,

            datasets: [{

                label: "Sales (₹)",

                data: sales,

                borderColor: "#019AA4",

                backgroundColor: "rgba(1, 154, 164, 0.12)",

                borderWidth: 3,

                tension: 0.4,

                fill: true

            }]
        },

        options: {

            responsive: true,

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }

    });

}


// ==========================================
// 2. HAMBURGER MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");

const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function () {

    const isOpen = sidebar.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// ==========================================
// 3. LOGOUT FUNCTIONALITY
// ==========================================

const logout = document.querySelector(".logout");

logout.addEventListener("click", function (event) {

    if (!confirm("Are you sure you want to logout?")) {

        event.preventDefault();

    } else {

        sessionStorage.removeItem("demoUser");

    }

});


// ==========================================
// 4. USER PROFILE
// ==========================================

const user = JSON.parse(
    sessionStorage.getItem("demoUser")
);

if (user) {

    document.getElementById("userName").textContent =
        user.name;

    document.getElementById("userRole").textContent =
        user.role;

}


// ==========================================
// 5. INDIAN CURRENCY FORMAT
// ==========================================

function formatCurrency(amount) {

    return amount.toLocaleString("en-IN", {

        style: "currency",

        currency: "INR",

        minimumFractionDigits: 0,

        maximumFractionDigits: 2

    });

}


// ==========================================
// 6. DISPLAY DYNAMIC INSIGHTS
// ==========================================

function displayInsights(insights) {

    const container =
        document.getElementById("insightsContainer");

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


// ==========================================
// 7. LOAD ANALYTICS DATA
// ==========================================

async function loadDashboardData() {

    const loading =
        document.getElementById("loading");

    const errorMessage =
        document.getElementById("errorMessage");

    loading.style.display = "block";

    errorMessage.textContent = "";

    try {

        // Fetch Arihant's analytics JSON

        const response = await fetch(
            "../analytics/analytics_data.json"
        );

        if (!response.ok) {

            throw new Error("Unable to fetch analytics data");

        }

        const data = await response.json();

        const dailySales = data.daily_analysis;


        // Validate sales data

        if (
            !Array.isArray(dailySales) ||
            dailySales.length === 0 ||
            dailySales.some(day =>
                !day ||
                !Number.isFinite(day.total_sales) ||
                !Number.isFinite(Date.parse(day.sale_date))
            )
        ) {

            throw new Error("Invalid or empty sales data");

        }


        // Sort sales according to date

        dailySales.sort((a, b) =>

            new Date(a.sale_date) - new Date(b.sale_date)

        );


        // ==================================
        // 8. CALCULATE TOTAL SALES
        // ==================================

        const totalSales = dailySales.reduce(

            (sum, day) => sum + day.total_sales, 0

        );

        document.getElementById("totalSales").textContent =
            formatCurrency(totalSales);


        // ==================================
        // 9. DISPLAY SALES PERIOD
        // ==================================

        const firstDate = dailySales[0].sale_date;

        const lastDate =
            dailySales[dailySales.length - 1].sale_date;

        document.getElementById("salesPeriod").textContent =
            firstDate + " to " + lastDate;


        // ==================================
        // 10. CALCULATE AVERAGE DAILY SALES
        // ==================================

        const averageSales =
            totalSales / dailySales.length;


        // ==================================
        // 11. FIND HIGHEST SALES DAY
        // ==================================

        const highestSalesDay = dailySales.reduce(

            (highest, current) =>

                current.total_sales > highest.total_sales

                    ? current

                    : highest

        );


        // ==================================
        // 12. GENERATE SALES INSIGHTS
        // ==================================

        const insights = [

            {

                title: "Highest Sales Day",

                description:
                    formatCurrency(highestSalesDay.total_sales)
                    + " recorded on "
                    + highestSalesDay.sale_date

            },

            {

                title: "Average Daily Sales",

                description:
                    formatCurrency(averageSales)
                    + " per recorded day."

            }

        ];


        // Add gross profit if available

        if (Number.isFinite(data.summary?.gross_profit)) {

            insights.push({

                title: "Gross Profit",

                description:
                    formatCurrency(data.summary.gross_profit)

            });

        }

        displayInsights(insights);


        // ==================================
        // 13. GET LATEST SEVEN DAYS
        // ==================================

        const weekStart =
            Date.parse(lastDate) - (6 * 24 * 60 * 60 * 1000);

        const weeklySales = dailySales.filter(day =>

            Date.parse(day.sale_date) >= weekStart

        );


        // ==================================
        // 14. CREATE SALES CHART
        // ==================================

        try {

            createSalesChart(weeklySales);

        } catch (chartError) {

            errorMessage.textContent =
                "Unable to display the sales chart.";

            console.error(chartError);

        }


    } catch (error) {

        errorMessage.textContent =
            "Unable to load sales data. Please try again.";

        console.error(error);

    } finally {

        loading.style.display = "none";

    }

}


// ==========================================
// 15. EXECUTE ON PAGE LOAD
// ==========================================

loadDashboardData();