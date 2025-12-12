import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-editar-tarefas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './editar-tarefas.html',
  styleUrl: './editar-tarefas.css',
})
export class EditarTarefas implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Dados do formulário
  tarefaId: string = '';
  titulo: string = '';
  descricao: string = '';
  status: number = 1;

  // Lista de status
  listaStatus = signal<any[]>([]);
  loading = signal<boolean>(false);

  ngOnInit(): void {
    // Obtém o ID da rota
    this.tarefaId = this.route.snapshot.paramMap.get('id') || '';

    // Carrega os status disponíveis
    this.carregarStatus();

    // Carrega os dados da tarefa
    if (this.tarefaId) {
      this.carregarTarefa();
    }
  }

  // Carrega lista de status do endpoint
  carregarStatus(): void {
    this.http.get<any[]>('http://localhost:5299/api/Tarefas/status').subscribe({
      next: (data) => {
        this.listaStatus.set(data);
        console.log('Status carregados:', data);
      },
      error: (error) => {
        console.error('Erro ao carregar status:', error);
      },
    });
  }

  // Carrega dados da tarefa pelo ID
  carregarTarefa(): void {
    this.loading.set(true);
    this.http.get<any>(`http://localhost:5299/api/Tarefas/${this.tarefaId}`).subscribe({
      next: (data) => {
        this.titulo = data.titulo;
        this.descricao = data.descricao;
        this.status = data.status;
        console.log('Tarefa carregada:', data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erro ao carregar tarefa:', error);
        alert('Erro ao carregar dados da tarefa.');
        this.loading.set(false);
      },
    });
  }

  // Salva as alterações
  salvar(): void {
    if (!this.titulo || !this.descricao) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    const dadosAtualizados = {
      titulo: this.titulo,
      descricao: this.descricao,
      status: Number(this.status),
    };

    this.http
      .put(`http://localhost:5299/api/Tarefas/alterar/${this.tarefaId}`, dadosAtualizados)
      .subscribe({
        next: () => {
          console.log('Tarefa atualizada com sucesso');
          alert('Tarefa atualizada com sucesso!');
          this.router.navigate(['/consultar-tarefas']);
        },
        error: (error) => {
          console.error('Erro ao atualizar tarefa:', error);
          alert('Erro ao atualizar tarefa. Tente novamente.');
        },
      });
  }

  // Cancela e volta para consulta
  cancelar(): void {
    this.router.navigate(['/consultar-tarefas']);
  }
}
