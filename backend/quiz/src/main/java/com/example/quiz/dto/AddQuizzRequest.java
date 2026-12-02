package com.example.quiz.dto;

import java.util.List;

public class AddQuizzRequest {
    private String nume;
    private List<QuestionRequest> questions;
    
    public String getNume(){
        return nume;
    }
    public void setNume(String nume){
        this.nume = nume;
    }
    public List<QuestionRequest> getQuestions(){
        return questions;
    }
    public void setQuestions(List<QuestionRequest> questions){
        this.questions = questions;
    }
}
