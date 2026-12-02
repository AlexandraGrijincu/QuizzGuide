package com.example.quiz.dto;

public class LoginResponse {
    private boolean success;
    private String message;
    private String rol;
    private int id;

    public LoginResponse(boolean success, String message, String rol, int id) {
        this.success = success;
        this.message = message;
        this.rol = rol;
        this.id = id;
    }
    public boolean isSuccess() {
        return success;
    }
    public String getMessage() {
        return message;
    }
    public String getRol(){
        return rol;
    }
    public int getId(){
        return id;
    }
}
