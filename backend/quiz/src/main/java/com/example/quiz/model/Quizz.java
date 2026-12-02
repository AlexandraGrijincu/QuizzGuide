package com.example.quiz.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity 
@Table(name = "quizzuri")
public class Quizz {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idquizzuri;

    private int idusers;

    private String nume;

    public int getIdquizzuri(){
        return idquizzuri;
    }
    public String getNume(){
        return nume;
    }
    public void setNume(String nume){
        this.nume = nume;
    }
    public int getIdusers(){
        return idusers;
    }
    public void setIdusers(int idusers){
        this.idusers = idusers;
    }
    
}
