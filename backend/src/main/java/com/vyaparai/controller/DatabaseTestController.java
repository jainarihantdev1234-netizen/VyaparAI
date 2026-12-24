package com.vyaparai.controller;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DatabaseTestController {

    private final MongoTemplate mongoTemplate;

    public DatabaseTestController(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @GetMapping("/api/database-test")
    public String testDatabase() {

        mongoTemplate.getDb().runCommand(
            new org.bson.Document("ping", 1)
        );

        return "MongoDB Atlas Connected Successfully!";
    }
}
