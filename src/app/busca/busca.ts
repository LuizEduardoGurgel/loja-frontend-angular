import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LojaService } from '../loja-service';
import { CommonModule } from '@angular/common';
import { Produto } from '../produto';

@Component({
  selector: 'app-busca',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './busca.html',
  styleUrl: './busca.css'
})
export class Busca {

  produto: Produto | null = null;
  formID: FormGroup;

  constructor(private ls: LojaService, private fb: FormBuilder){
    this.formID = this.fb.group({
      id: ['', [Validators.required, Validators.min(1)]],
    });
    
  }

  search(): void{
    const id = this.formID.value.id;

    if(!id) return;

    this.ls.getProdutoByID(id).subscribe(res => {
      this.produto = res
    })
  }

}
