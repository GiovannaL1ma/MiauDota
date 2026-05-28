import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PetService } from '../../services/pet.service';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.component.html',
  styleUrls: ['./detalhes.component.css']
})

export class DetalhesComponent implements OnInit {
  pet: any = {};
  modalExcluirAberto = false;
  toastVisivel = false;
  toastMsg = '';

  constructor(
    private route: ActivatedRoute,
    private petService: PetService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      this.showToast('ID do pet não informado.');
      return;
    }

    const id = Number(idParam);

    this.petService.buscarPet(id).subscribe(
      (p) => {
        this.pet = p;
      },
      (err) => {
        this.showToast('Erro ao carregar o pet.');
      }
    );
  }

  atualizar(): void {
    if (!this.pet || !this.pet.id) {
      this.showToast('Pet inválido.');
      return;
    }

    this.petService.updatePet(this.pet.id, this.pet).subscribe(
      () => this.showToast('✅ Pet atualizado com sucesso!'),
      () => this.showToast('Erro ao atualizar pet.')
    );
  }

  excluir(): void {
    if (!this.pet || !this.pet.id) return;

    this.petService.deletePet(this.pet.id).subscribe(
      () => {
        this.modalExcluirAberto = false;
        this.showToast('🗑️ Pet excluído.');
        setTimeout(() => this.router.navigate(['/pets']), 1500);
      },
      () => this.showToast('Erro ao excluir pet.')
    );
  }

  fecharModalFora(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.modalExcluirAberto = false;
    }
  }

  private showToast(msg: string, duration = 2800): void {
    this.toastMsg = msg;
    this.toastVisivel = true;
    setTimeout(() => (this.toastVisivel = false), duration);
  }

}
