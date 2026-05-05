import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Importação correta do ChangeDetectorRef
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Medicamentos } from '../../core/services/medicamentos';
import { Medicamento } from '../../core/services/types/types';

@Component({
  selector: 'app-alterar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './alterar.html',
  styleUrl: './alterar.css',
})
export class Alterar implements OnInit {
  form!: FormGroup;
  idMedicamento!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private medicamentos: Medicamentos,
    private cdr: ChangeDetectorRef // 2. Injetando o ChangeDetectorRef no construtor
  ) { }

  ngOnInit(): void {
    this.idMedicamento = Number(this.route.snapshot.paramMap.get('id'));

    // 3. Criando o grupo com 'composicao' SEM ACENTO (igualzinho ao HTML)
    this.form = this.fb.group({
      nome: [''],
      composicao: [''], 
      dosagem: [''],
      fabricante: [''],
      categoria: [''],
      efeitosColaterais: [''],
      preco: ['']
    });

    this.medicamentos.buscarPorId(this.idMedicamento).subscribe(medicamento => {
      if (medicamento) {
        // 4. Preenchendo o valor para o controle 'composicao' SEM ACENTO
        this.form.patchValue({
          nome: medicamento.nome,
          composicao: medicamento.composicao, 
          dosagem: medicamento.dosagem,
          fabricante: medicamento.fabricante,
          categoria: medicamento.categoria,
          efeitosColaterais: medicamento.efeitosColaterais,
          preco: medicamento.preco
        });
        
        // 5. Forçando o Angular a atualizar a tela AGORA, tirando o delay
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      const medicamentoAtualizado: Medicamento = {
        id: this.idMedicamento, 
        ...this.form.value // Pega todos os valores do form. O campo 'composicao' sem acento será incluído corretamente aqui.
      };

      this.medicamentos.editar(medicamentoAtualizado).subscribe(() => {
        this.router.navigate(['/listagem']);
      });
    }
  }
}