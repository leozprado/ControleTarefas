import { Component, signal, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consultar-tarefas',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './consultar-tarefas.html',
  styleUrl: './consultar-tarefas.css',
})
export class ConsultarTarefas implements OnInit {
  private http = inject(HttpClient);

  // Signal para armazenar as tarefas
  tarefas = signal<any[]>([]);

  // Signal para controlar o loading
  loading = signal<boolean>(false);

  ngOnInit(): void {
    // Carrega as tarefas ao inicializar o componente
    this.loading.set(true);
    this.http.get<any[]>('http://localhost:5299/api/Tarefas').subscribe({
      next: (data) => {
        this.tarefas.set(data);
        console.log('Tarefas carregadas:', data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erro ao consultar tarefas:', error);
        alert('Erro ao carregar tarefas. Verifique se a API está rodando.');
        this.loading.set(false);
      },
    });
  }

  // Função para excluir tarefa
  excluirTarefa(id: string): void {
    if (confirm('Deseja realmente excluir esta tarefa?')) {
      this.http.put(`http://localhost:5299/api/Tarefas/excluir/${id}`, {}).subscribe({
        next: () => {
          console.log('Tarefa excluída com sucesso');
          this.http.get<any[]>('http://localhost:5299/api/Tarefas').subscribe({
            next: (data) => {
              this.tarefas.set(data);
            },
          });
        },
        error: (error) => {
          console.error('Erro ao excluir tarefa:', error);
          alert('Erro ao excluir tarefa. Tente novamente.');
        },
      });
    }
  }
}
