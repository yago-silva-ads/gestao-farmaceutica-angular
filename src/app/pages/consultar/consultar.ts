import { Component, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // necessário para usar [(ngModel)]
import { Medicamentos } from '../../core/services/medicamentos';
import { Medicamento } from '../../core/services/types/types';

@Component({
  selector: 'app-consultar',
  imports: [CommonModule, FormsModule],
  templateUrl: './consultar.html',
  styleUrl: './consultar.css',
})
export class Consultar {
  idBusca: number | null = null;  // ID digitado no input
  medicamentoEncontrado: Medicamento | null = null; // Cliente encontrado
  erroBusca: string = ''; 
  // Mensagem de erro

  constructor(private medicamentos: Medicamentos,
    private cdr: ChangeDetectorRef 
  ) { }

  buscarMedicamento(): void {
    this.erroBusca = '';
    this.medicamentoEncontrado = null;

    if (this.idBusca != null) {
      //Chama o serviço Medicamentos, que faz um GET na API:GET http://localhost:3000/medicamentos/:id
      this.medicamentos.buscarPorId(this.idBusca).subscribe({
        //verifica se o medicamento foi retornado corretamente
        next: (medicamento) => {
          //Se encontrar o medicamento, salva em this.medicamentoEncontrado.
          //Isso automaticamente mostra os dados no HTML (*ngIf="medicamentoEncontrado").
          if (medicamento) {
            this.medicamentoEncontrado = medicamento;
          } else {
            this.erroBusca = 'Medicamento não encontrado.';
          }
          this.cdr.detectChanges();
        },
        //Se o medicamento não existir (for null ou undefined — dependendo da API), mostra a mensagem abaixo
        error: () => {
          this.erroBusca = 'Erro ao buscar medicamento.';
          this.cdr.detectChanges();
        }
      });
    }
  }
}

