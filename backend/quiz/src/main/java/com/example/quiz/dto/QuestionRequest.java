package com.example.quiz.dto;

import java.util.List;

public class QuestionRequest {
    private String text;
    private String feedback;
    private List<AnswerRequest> answers;
    
    public String getText(){
        return text;
    }
    public void setText(String text){
        this.text = text;
    }
    public String getFeedback(){
        return feedback;
    }
    public void setFeedback(String feedback){
        this.feedback = feedback;
    }
    public List<AnswerRequest> getAnswers(){
        return answers;
    }
    public void setAnswers(List<AnswerRequest> answers){
        this.answers = answers;
    }
}
