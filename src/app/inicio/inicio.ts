import { Component } from '@angular/core';
import { Produto } from '../produto';
import { LojaService } from '../loja-service';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {

  produtos: Produto[] = [];

  constructor(private ls: LojaService) {
      this.ls.getProdutos().subscribe(res => {
        this.produtos = res
      })
  }

}
