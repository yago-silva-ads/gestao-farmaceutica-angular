import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Medicamentos } from '../../core/services/medicamentos';
import { Medicamento } from '../../core/services/types/types';
@Component({
  selector: 'app-cadastrar',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {
titulo = 'Cadastro de Medicamento';
  medicamento: Medicamento = {} as Medicamento;

  constructor(
    private service: Medicamentos,
    private router: Router
  ) { }

  submeter() {
    this.service.incluir(this.medicamento).subscribe(() => {
      this.router.navigate(['/listagem']);
    });
  }

}
