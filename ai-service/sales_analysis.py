
import pandas as pd
import json
from pathlib import Path

# Project file paths
BASE_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = BASE_DIR / "dataset" / "sample_sales.csv"
OUTPUT_PATH = BASE_DIR / "frontend" / "analytics" / "analytics_data.json"


# 1. Load sales data
def load_data():
    df = pd.read_csv(DATASET_PATH)
    df["sale_date"] = pd.to_datetime(df["sale_date"])

    if df.empty:
        raise ValueError("Sales dataset is empty.")

    return df


# 2. Calculate overall business performance
def sales_summary(df):
    total_sales = float(df["total_sales"].sum())
    gross_profit = float(df["gross_profit"].sum())
    total_quantity = int(df["quantity_sold"].sum())

    profit_margin = (
        (gross_profit / total_sales) * 100
        if total_sales > 0 else 0
    )

    return {
        "total_sales": round(total_sales, 2),
        "gross_profit": round(gross_profit, 2),
        "total_quantity_sold": total_quantity,
        "unique_products": int(df["product_id"].nunique()),
        "sales_records": len(df),
        "gross_profit_margin": round(profit_margin, 2)
    }


# 3. Analyse individual products
def product_analysis(df):
    products = df.groupby(
        ["product_id", "product_name"],
        as_index=False
    )[["quantity_sold", "total_sales", "gross_profit"]].sum()

    return products.sort_values(
        by="quantity_sold",
        ascending=False
    )


# 4. Analyse daily sales and profit
def daily_analysis(df):
    daily = df.groupby(
        "sale_date",
        as_index=False
    )[["total_sales", "gross_profit"]].sum()

    return daily.sort_values("sale_date")


# 5. Export analytics for the website
def export_results(summary, products, daily):
    daily = daily.copy()
    daily["sale_date"] = daily["sale_date"].dt.strftime(
        "%Y-%m-%d"
    )

    results = {
        "data_source": "synthetic",
        "summary": summary,
        "product_analysis": products.to_dict(orient="records"),
        "daily_analysis": daily.to_dict(orient="records")
    }

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    with open(OUTPUT_PATH, "w", encoding="utf-8") as file:
        json.dump(results, file, indent=4)

    print("\nAnalytics data exported successfully.")


# 6. Main program
def main():
    df = load_data()

    summary = sales_summary(df)
    products = product_analysis(df)
    daily = daily_analysis(df)

    print("\n===== VYAPAR AI SALES REPORT =====")

    for key, value in summary.items():
        print(f"{key}: {value}")

    print("\n===== PRODUCT PERFORMANCE =====")
    print(products.to_string(index=False))

    print("\n===== DAILY PERFORMANCE =====")
    print(daily.to_string(index=False))

    highest = daily.loc[daily["total_sales"].idxmax()]
    lowest = daily.loc[daily["total_sales"].idxmin()]

    print("\nHighest sales date:", highest["sale_date"].date())
    print("Highest daily sales:", highest["total_sales"])

    print("\nLowest sales date:", lowest["sale_date"].date())
    print("Lowest daily sales:", lowest["total_sales"])

    print("Average daily sales:",
          round(daily["total_sales"].mean(), 2))

    print("\nBest-selling product:",
          products.iloc[0]["product_name"])

    export_results(summary, products, daily)


if __name__ == "__main__":
    main()
