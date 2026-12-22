
import pandas as pd
import json
from pathlib import Path

# Project file paths
BASE_DIR = Path(__file__).resolve().parent.parent

DATASET_PATH = BASE_DIR / "dataset" / "sample_sales.csv"

OUTPUT_PATH = (
    BASE_DIR / "frontend" / "analytics"
    / "forecast_data.json"
)

WINDOW_SIZE = 7
FORECAST_DAYS = 7


# 1. Load historical sales data
def load_data():
    df = pd.read_csv(DATASET_PATH)

    if df.empty:
        raise ValueError("Sales dataset is empty.")

    df["sale_date"] = pd.to_datetime(df["sale_date"])

    return df


# 2. Prepare product-wise daily demand
def prepare_daily_demand(df):
    daily_demand = df.pivot_table(
        index="sale_date",
        columns="product_id",
        values="quantity_sold",
        aggfunc="sum",
        fill_value=0
    )

    daily_demand = daily_demand.sort_index()

    daily_demand = daily_demand.asfreq(
        "D", fill_value=0
    )

    return daily_demand


# 3. Forecast future product demand
def forecast_demand(df, daily_demand):

    if len(daily_demand) < WINDOW_SIZE:
        raise ValueError("Insufficient historical sales data.")

    # Select the last 7 days
    recent_demand = daily_demand.tail(WINDOW_SIZE)

    # Calculate average daily demand
    daily_forecast = recent_demand.mean()

    # Predict demand for the next 7 days
    weekly_forecast = daily_forecast * FORECAST_DAYS

    # Create forecasting results
    results = pd.DataFrame({
        "product_id": daily_forecast.index,
        "predicted_daily_demand": daily_forecast.values,
        "predicted_weekly_demand": weekly_forecast.values
    })

    # Get product names
    products = df[
        ["product_id", "product_name"]
    ].drop_duplicates("product_id")

    # Combine product names with predictions
    results = results.merge(
        products,
        on="product_id"
    )

    results = results[
        [
            "product_id",
            "product_name",
            "predicted_daily_demand",
            "predicted_weekly_demand"
        ]
    ]

    results = results.round(2)

    results = results.sort_values(
        by="predicted_weekly_demand",
        ascending=False
    )

    return results


# 4. Export forecasting results to JSON
def export_results(results, daily_demand):

    last_date = daily_demand.index.max()

    forecast_start = last_date + pd.Timedelta(days=1)

    forecast_end = last_date + pd.Timedelta(
        days=FORECAST_DAYS
    )

    forecast_data = {
        "data_source": "synthetic",
        "model": "Moving Average",
        "window_size": WINDOW_SIZE,
        "forecast_days": FORECAST_DAYS,
        "forecast_start": forecast_start.strftime("%Y-%m-%d"),
        "forecast_end": forecast_end.strftime("%Y-%m-%d"),

        "summary": {
            "total_products": len(results),
            "predicted_total_demand": round(
                float(results["predicted_weekly_demand"].sum()),
                2
            )
        },

        "product_forecasts": results.to_dict(
            orient="records"
        )
    }

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(OUTPUT_PATH, "w", encoding="utf-8") as file:
        json.dump(forecast_data, file, indent=4)

    print("\nForecast data exported successfully.")


# 5. Main program
def main():

    df = load_data()

    daily_demand = prepare_daily_demand(df)

    results = forecast_demand(df, daily_demand)

    print("\n===== VYAPARAI DEMAND FORECAST =====")

    print("Model: 7-Day Moving Average")
    print("Historical days:", len(daily_demand))
    print("Forecast period:", FORECAST_DAYS, "days")

    print("\n===== PRODUCT-WISE DAILY DEMAND =====")

    print(daily_demand.to_string())

    print("\n===== PRODUCT-WISE FORECAST =====")

    print(results.to_string(index=False))

    print("\nHighest predicted demand product:")

    highest_demand = results["predicted_weekly_demand"].max()

    top_products = results[
        results["predicted_weekly_demand"] == highest_demand
    ]

    print(top_products[
        ["product_name", "predicted_weekly_demand"]
    ].to_string(index=False))

    print("\nTotal predicted demand for next 7 days:")

    print(
        round(results["predicted_weekly_demand"].sum(), 2)
    )

    export_results(results, daily_demand)


if __name__ == "__main__":
    main()
