package com.example.quiz.dto;

public class AddQuizzResponse {
    private boolean success;
    private String message;
    private int id;

    public AddQuizzResponse(boolean success, String message, int id) {
        this.success = success;
        this.message = message;
        this.id = id;
    }
    public boolean isSuccess() {
        return success;
    }
    public String getMessage() {
        return message;
    }
    public int getId(){
        return id;
    }
}
