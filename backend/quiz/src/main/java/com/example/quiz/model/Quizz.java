package com.example.quiz.model;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity 
@Table(name = "quizzuri")
public class Quizz {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idquizzuri;

    private int idusers;
    private String nume;
    
    @OneToMany(mappedBy = "quizz", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Question> questions = new ArrayList<>();
    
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
