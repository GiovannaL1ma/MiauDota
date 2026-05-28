import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pet-card',
  templateUrl: './pet-card.component.html',
  styleUrls: ['./pet-card.component.css']
})

export class PetCardComponent {
@Input() pet: any;
  modalAberto = false;

  abrirModal() {
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
  }

  fecharModalFora(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.fecharModal();
    }
  }

  getWhatsappLink(): string {
    const numero = (this.pet.whatsapp || '11987654321').replace(/\D/g, '');
    const msg = encodeURIComponent(`Olá! Tenho interesse em adotar o ${this.pet.nome} 🐾`);
    return `https://wa.me/55${numero}?text=${msg}`;
  }

}