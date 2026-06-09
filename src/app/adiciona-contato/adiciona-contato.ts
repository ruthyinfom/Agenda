import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export class Contato {
  private nome: string
  private telefone: string
  private email: string
  private aniversario: string 
  private tipoContato: TipoContato

  constructor(nome: string, telefone: string, email: string, 
              aniversario: string, tipoContato: TipoContato) {
                this.nome = nome; 
                this.telefone = telefone; 
                this.email = email; 
                this.aniversario = aniversario; 
                this.tipoContato = tipoContato
  }
  get nomeM(): string {
    return this.nome;
  }
  set nomeM(novoNome: string) {
    if (novoNome.trim() === "") {
      throw new Error("O nome não pode ser vazio.");
    }
    this.nome = novoNome;
  }
  get telefoneT(): string {
    return this.telefone;
  }
  set telefoneT(novoTelefone: string) {
    if (novoTelefone.trim() === "") {
      throw new Error("O telefone não pode ser vazio.");
    }
    this.telefone = novoTelefone;
  }
  get emailE(): string {
    return this.email;
  }
  set emailE(novoEmail: string) {
    if (novoEmail.trim() === "") {
      throw new Error("O email não pode ser vazio.");
    }
    this.email = novoEmail;
  }
  get aniversarioA(): string {
    return this.aniversario;
  }
  set aniversarioA(novoAniversario: string) {
    this.aniversario = novoAniversario;
  }
  get tipoContatoC(): TipoContato {
    return this.tipoContato;
  }
  set tipoContatoC(novoContato: TipoContato) {
    if (novoContato === undefined || novoContato === null) {
      throw new Error("O contato não pode ser vazio.");
    }
    this.tipoContato = novoContato;
  }
}
export enum TipoContato {
  Pessoal = 'Pessoal',
  Trabalho = 'Trabalho',
  Familia = 'Família',
  Outro = 'Outro'
}

@Component({
  selector: 'app-adiciona-contato',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.scss',
})

export class AdicionaContato {
  #formBuilder = inject(FormBuilder);
  protected formContato: FormGroup; 
  protected TipoContato = TipoContato;

   constructor() {
      this.formContato = this.#formBuilder.group({
      nome: ["", [Validators.required, Validators.minLength(3), 
                      Validators.maxLength(150)]],
      telefone: ["", [Validators.required, Validators.maxLength(20)]],
      email: ["", [Validators.required, Validators.email]],
      aniversario: ["", [Validators.required]],
      tipoContato: ["", [Validators.required]]
    })
   }

  contatos: Contato[] = []; 

cadastrarContato() {
  if (this.formContato.invalid) {
    return;
}
  const dados = this.formContato.value;
  const novoContato = new Contato(
    dados.nome,
    dados.telefone,
    dados.email,
    dados.aniversario,
    dados.tipoContato
  );
  this.contatos.push(novoContato);
  this.formContato.reset();
}
}