package com.example.quiz.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "question")
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idquestion;
    @Column(name = "idquizzuri", insertable = false, updatable = false)
    private int idquizzuri;

    private String text;
    private String feedback;

    @ManyToOne
    @JoinColumn(name = "idquizzuri", nullable = false)
    private Quizz quizz;
    public int getIdquestion(){
        return idquestion;
    }
    public int getIdquizzuri(){
        return idquizzuri;
    }
    public void setIdquizzuri(int idquizzuri){
        this.idquizzuri = idquizzuri;
    }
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
    // setter pentru relatia cu quiz-ul (acesta lipsea: fara el campul "quizz" ramanea null la salvare)
    public void setQuizz(Quizz quizz){
        this.quizz = quizz;
    }
}
