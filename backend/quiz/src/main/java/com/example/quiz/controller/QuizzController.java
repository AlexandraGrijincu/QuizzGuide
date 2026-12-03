package com.example.quiz.controller;

import com.example.quiz.repository.AnswerRepository;
import com.example.quiz.repository.QuestionRepository;
import com.example.quiz.repository.QuizzRepository;
import com.example.quiz.repository.UserRepository;


import java.util.Collections;
import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.quiz.dto.AddQuizzRequest;
import com.example.quiz.dto.AddQuizzResponse;
import com.example.quiz.dto.AnswerRequest;
import com.example.quiz.dto.QuestionRequest;
import com.example.quiz.model.Answer;
import com.example.quiz.model.Question;
import com.example.quiz.model.Quizz;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;



@RestController
@RequestMapping("/quizzes")
@CrossOrigin(origins = "http://localhost:63342")
public class QuizzController {
    private QuizzRepository quizzRepository;
    private QuestionRepository questionRepository;
    private AnswerRepository answerRepository;
    private UserRepository userRepository;

    public QuizzController(QuizzRepository quizzRepository, QuestionRepository questionRepository, AnswerRepository answerRepository, UserRepository userRepository) {
        this.quizzRepository = quizzRepository;
        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.userRepository = userRepository;
    }

    // @Transactional = quizul, intrebarile si raspunsurile se salveaza impreuna; daca ceva da eroare, nu ramane nimic salvat pe jumatate
    @Transactional
    @PostMapping("/{idusers}")
    public AddQuizzResponse addQuizz(@PathVariable int idusers, @RequestBody AddQuizzRequest request) {
        if (!userRepository.existsById(idusers)){
            return new AddQuizzResponse(false, "Utilizatorul nu a fost gasit", 0);
        }
        if(request.getNume() == null || request.getNume().isBlank()){
            return new AddQuizzResponse(false, "Quizul are nevoie de un nume", 0);
        }
        Quizz quizz = new Quizz();
        quizz.setIdusers(idusers);
        quizz.setNume(request.getNume());
        Quizz savedQuizz = quizzRepository.save(quizz);
        if (request.getQuestions() != null) {
            for (QuestionRequest qReq : request.getQuestions()) {
                Question question = new Question();
                question.setQuizz(savedQuizz);   // legam intrebarea de quiz prin obiect (nu prin id)
                question.setText(qReq.getText());
                question.setFeedback(qReq.getFeedback());
                Question savedQuestion = questionRepository.save(question);

                List<AnswerRequest> answers = qReq.getAnswers() != null ? qReq.getAnswers() : Collections.emptyList();
                for (AnswerRequest aReq : answers) {
                    Answer answer = new Answer();
                    answer.setQuestion(savedQuestion);   // legam raspunsul de intrebare prin obiect (nu prin id)
                    answer.setText(aReq.getText());
                    answer.setCorrect(aReq.isCorrect());
                    answerRepository.save(answer);
                }
            }
        }
        return new AddQuizzResponse(true, "Quizul a fost adaugat cu succes", savedQuizz.getIdquizzuri());
    }
    // Get quizuri unui profesor dupa idul lui
    @GetMapping("/teachers/{idusers}")
    public List<Quizz> getTeacherQuizz(@PathVariable int idusers) {
        return quizzRepository.findByIdusers(idusers);
    }
    // Get toate quizurile
    @GetMapping("/all")
    public List<Quizz> getMethodName() {
        return quizzRepository.findAll();
    }


}
