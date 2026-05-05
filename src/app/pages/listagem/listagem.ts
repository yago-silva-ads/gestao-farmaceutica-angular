import { Component, OnInit } from '@angular/core';
import { Medicamentos } from '../../core/services/medicamentos';
import { Medicamento } from '../../core/services/types/types';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-listagem',
  imports: [CommonModule, RouterModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css',
})
export class Listagem implements OnInit{
  listaMedicamentos: Medicamento[] = [];
  constructor(private service: Medicamentos) {}
   ngOnInit(): void {
    this.carregarMedicamentos(); 
  }
    carregarMedicamentos() {
    this.service.listar().subscribe((medicamentos) => {
      this.listaMedicamentos = medicamentos;
    });
  }

//Esse método serve para excluir um cliente da lista e atualizar a tela automaticamente, sem recarregar a página.
  excluir(id: number) {
    if (id) {
      this.service.excluir(id).subscribe(() => {
        // Remove o medicamento com o id correspondente da lista
        this.listaMedicamentos = this.listaMedicamentos.filter(medicamento => medicamento.id !== id);
      });
    }
  }





}
