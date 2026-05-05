import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medicamento } from './types/types';


@Injectable({
  providedIn: 'root',
})
export class Medicamentos {
  private readonly API = 'http://localhost:3000/medicamentos';
  constructor(private http: HttpClient) {}
  listar(): Observable<Medicamento[]> {
    return this.http.get<Medicamento[]>(this.API);
  }
  //Faz um POST com um novo medicamento para adicionar no banco de dados.
  incluir(medicamento: Medicamento): Observable<Medicamento> {
    return this.http.post<Medicamento>(this.API, medicamento);
  }
  //Faz um DELETE para excluir um cliente no banco de dados.
  excluir(id: number): Observable<Medicamento> {
    return this.http.delete<Medicamento>(this.API + `/${id}`);
  }
  //Faz um PUT para alterar um cliente no banco de dados.
  editar(medicamento: Medicamento): Observable<Medicamento> {
    const url = `${this.API}/${medicamento.id}`
    return this.http.put<Medicamento>(url, medicamento)
  }
  //Faz um GET para pegar o cliente de ID informado.
  buscarPorId(id: number): Observable<Medicamento | undefined> {
    return this.http.get<Medicamento>(this.API + `/${id}`);
  }
  
}
