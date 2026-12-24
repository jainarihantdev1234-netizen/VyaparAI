package com.vyaparai.model;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Document(collection = "products")
public class Product {
    @Id
    private String productId;
    private String productName;
    private String category;
    private double sellingPrice;
    private int currentStock;
    private int reorderLevel;
    // Constructor
    public Product(String productId, String productName,
                   String category, double sellingPrice,
                   int currentStock, int reorderLevel) {
        this.productId = productId;
        this.productName = productName;
        this.category = category;
        this.sellingPrice = sellingPrice;
        this.currentStock = currentStock;
        this.reorderLevel = reorderLevel;
    }
    // Getters
    public String getProductId() {
        return productId;
    }
    public String getProductName() {
        return productName;
    }
    public String getCategory() {
        return category;
    }
    public double getSellingPrice() {
        return sellingPrice;
    }
    public int getCurrentStock() {
        return currentStock;
    }
    public int getReorderLevel() {
        return reorderLevel;
    }
    // Setters
    public void setProductName(String productName) {
        this.productName = productName;
    }
    public void setCategory(String category) {
        this.category = category;
    }
    public void setSellingPrice(double sellingPrice) {
        this.sellingPrice = sellingPrice;
    }
    public void setCurrentStock(int currentStock) {
        this.currentStock = currentStock;
    }
    public void setReorderLevel(int reorderLevel) {
        this.reorderLevel = reorderLevel;
    }
}