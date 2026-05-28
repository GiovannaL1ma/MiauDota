import { Component } from '@angular/core';
import { PetService } from '../../services/pet.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {

  pet = {
    nome: '',
    idade: '',
    raca: '',
    tipo: '',
    descricao: '',
    imagem: ''
  };

  constructor(
    private petService: PetService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  salvar() {

    this.petService.salvarPet(this.pet)
      .subscribe({
        next: (res: any) => {
      const snack = this.snackBar.open(
        res.mensagem,
        'Ver pet',
        {
          duration: 3000
        }
      );

      snack.onAction().subscribe(() => {
        this.router.navigate(['/pets']);
      });

        },

        error: () => {

          this.snackBar.open(
            'Erro ao cadastrar!',
            'Fechar',
            {
              duration: 3000
            }
          );

        }
      });

  }

}