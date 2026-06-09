import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export class Contato {
  private nome: string
  private telefone: string
  private email: string
  private aniversario: Date 
  private tiposContatos: TipoContato[]

  constructor(nome: string, telefone: string, email: string, 
              aniversario: Date, tiposContatos: TipoContato[]) {
                this.nome = nome; 
                this.telefone = telefone; 
                this.email = email; 
                this.aniversario = aniversario; 
                this.tiposContatos = tiposContatos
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
  get aniversarioA(): Date {
    return this.aniversario;
  }
  set aniversarioA(novoAniversario: Date) {
    this.aniversario = novoAniversario;
  }
  get tiposContatosC(): TipoContato[] {
    return this.tiposContatos;
  }
  set tiposContatosC(novoContato: TipoContato[]) {
    if (novoContato.length === 0) {
      throw new Error("O contato não pode ser vazio.");
    }
    this.tiposContatos = novoContato;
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
  imports: [ReactiveFormsModule],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.scss',
})

export class AdicionaContato {
  #formBuilder = inject(FormBuilder);
  protected formContato: FormGroup; 

   constructor() {
      this.formContato = this.#formBuilder.group({
      nome: ["", [Validators.required, Validators.minLength(3), 
                      Validators.maxLength(150)]],
      telefone: ["", [Validators.required, Validators.maxLength(13)]],
      email: ["", [Validators.required, Validators.email]],
      aniversario: ["", [Validators.required]],
      tiposContatos: ["", [Validators.required]]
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
    new Date(dados.aniversario),
    dados.tiposContatos
  );
  this.contatos.push(novoContato);
  this.formContato.reset();
}
}