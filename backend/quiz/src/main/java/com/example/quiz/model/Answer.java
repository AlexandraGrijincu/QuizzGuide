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
@Table(name = "answer")
public class Answer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idanswer;
    @Column(name = "idquestion", insertable = false, updatable = false)
    private int idquestion;
    private String text;
    private boolean correct;
    @ManyToOne
    @JoinColumn(name = "idquestion", nullable = false)
    private Question question;

    public int getIdanswer(){
        return idanswer;
    }
    public int getIdquestion(){
        return idquestion;
    }
    public void setIdquestion(int idquestion){
        this.idquestion = idquestion;
    }
    public String getText(){
        return text;
    }
    public void setText(String text){
        this.text = text;
    }
    public boolean isCorrect(){
        return correct;
    }
    public void setCorrect(boolean correct){
        this.correct = correct;
    }
    // setter pentru relatia cu intrebarea (acesta lipsea: fara el campul "question" ramanea null la salvare)
    public void setQuestion(Question question){
        this.question = question;
    }
}
