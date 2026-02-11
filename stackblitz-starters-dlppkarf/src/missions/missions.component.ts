import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-missions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './missions.component.html',
  styleUrls: ['./missions.component.css']
})

export class MissionsComponent {

  
  currentQuestion = 0;
xp = 0;
quizFinished = false;
quizStarted = false; // 👈 AGREGA ESTA

questions = [
  {
    question: '¿Quién forjó el Anillo Único?',
    options: ['Saruman', 'Sauron', 'Celebrimbor'],
    correct: 'Sauron'
  },
  {
    question: '¿Cómo se llama el hobbit que lleva el Anillo a Mordor?',
    options: ['Bilbo', 'Frodo', 'Sam'],
    correct: 'Frodo'
  },
  {
    question: '¿Qué criatura guía a Frodo y Sam hacia Mordor?',
    options: ['Gollum', 'Balrog', 'Nazgûl'],
    correct: 'Gollum'
  },
  {
    question: '¿Cómo se llama la espada que empuña Aragorn?',
    options: ['Andúril', 'Glamdring', 'Orcrist'],
    correct: 'Andúril'
  },
  {
    question: '¿Dónde debe destruirse el Anillo Único?',
    options: ['Minas Tirith', 'Monte del Destino', 'Rivendel'],
    correct: 'Monte del Destino'
  }
];


  get progress() {
    return Math.floor((this.currentQuestion / this.questions.length) * 100);
  }

  startQuiz() {
    this.currentQuestion = 0;
    this.xp = 0;
    this.quizFinished = false;
    this.quizStarted = true; //
  }

  answer(option: string) {

    if (option === this.questions[this.currentQuestion].correct) {
      this.xp += 20;
    }
  
    this.currentQuestion++;
  
    if (this.currentQuestion >= this.questions.length) {
      this.quizFinished = true;
      this.quizStarted = false; // 👈 CIERRA QUIZ
    }
  }
}
