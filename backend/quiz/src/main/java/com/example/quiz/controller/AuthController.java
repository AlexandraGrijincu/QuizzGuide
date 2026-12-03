package com.example.quiz.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.example.quiz.repository.UserRepository;
import com.example.quiz.dto.LoginRequest;
import com.example.quiz.dto.LoginResponse;
import com.example.quiz.dto.RegisterRequest;
import com.example.quiz.model.User;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@RestController 
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:63342")
public class AuthController {
    private final UserRepository userRepository;
    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail());
        if(user == null){
            return new LoginResponse(false, "Parola sau Emailul este greșit",null,0);
        }
        if(!user.getPassword().equals(request.getPassword())){
            return new LoginResponse(false, "Parola sau Emailul este greșit",null,0);
        }
        return new LoginResponse(true, "Logare reușită",user.getRol(),user.getIdusers());
    }
    @PostMapping("/register")
    public LoginResponse register(@RequestBody RegisterRequest request) {
            if(userRepository.findByEmail(request.getEmail())!=null){
                return new LoginResponse(false, "Email deja inregistrat", null,0);
            }
            Pattern pattern = Pattern.compile("[a-zA-Z0-9.-_]+@[a-z].[a-z]{2,4}", Pattern.CASE_INSENSITIVE);
            Matcher matcher = pattern.matcher(request.getEmail());
            boolean matchFound = matcher.find();
            if(!matchFound)
            {
                return new LoginResponse(false, "Trebuie sa fie email", null,0);
            }
            String rol = request.getRol();
            if(rol == null || (!rol.equalsIgnoreCase("pupil") && !rol.equalsIgnoreCase("teacher"))){
                return new LoginResponse(false, "Rolul trebuie sa fie pupil sau teacher",null,0);
            }
            String username = request.getUsername();
            if(username == null){
                return new LoginResponse(false, "Trebuie introdus un nume de utilizator", null, 0);
            }
            User newUser = new User();
            newUser.setUsername(request.getUsername());
            newUser.setEmail(request.getEmail());
            newUser.setPassword(request.getPassword());
            newUser.setRol(rol.toLowerCase());
            userRepository.save(newUser);
            return new LoginResponse(true, "Inregistrare reusita", newUser.getRol(), newUser.getIdusers());
    }
}
