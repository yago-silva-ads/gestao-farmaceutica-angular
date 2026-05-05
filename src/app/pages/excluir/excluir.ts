import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Medicamentos } from '../../core/services/medicamentos';

@Component({
  selector: 'app-excluir',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './excluir.html',
  styleUrl: './excluir.css',
})
export class Excluir {
  idExcluir: number | null = null;
  mensagemSucesso: string = '';
  erroMensagem: string = '';

  // CONSTRUCTOR correto com Router injetado
  constructor(
    private medicamentos: Medicamentos,
    private cdr: ChangeDetectorRef,

    private router: Router, // <- AQUI!
  ) {}

  excluirMedicamento(): void {
    this.mensagemSucesso = '';
    this.erroMensagem = '';

    if (this.idExcluir != null) {
      this.medicamentos.excluir(this.idExcluir).subscribe({
        next: () => {
          this.mensagemSucesso = `Medicamento com ID ${this.idExcluir} excluído com sucesso.`;
          this.cdr.detectChanges();

          setTimeout(() => {
            // Só depois de 2 segundos ele executa a navegação
            this.router.navigate(['/listagem']);
            this.idExcluir = null;
          }, 2000);
        },

        error: () => {
          this.erroMensagem = `Erro ao excluir o medicamento.`;
          this.cdr.detectChanges();
        },
      });
    }
  }
}









