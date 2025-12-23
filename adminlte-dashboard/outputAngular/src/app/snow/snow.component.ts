import { Component, OnInit } from '@angular/core';
import { Snow } from './snow.model';
import { SnowService } from './snow.service';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-snow',
  templateUrl: './snow.component.html',
  styleUrls: ['./snow.component.css'],
  standalone: true,
  imports: [FormsModule, CurrencyPipe, CommonModule],
})
export class SnowComponent implements OnInit {

  selectedSnow: Snow = this.createEmptySnow();
  snow: Snow[] = [];
  filteredSnow: Snow[] = [];
  paginatedSnow: Snow[] = [];

  itemsPerPage: number = 5;
currentPage: number = 1;


searchTerm: string = '';

  mostrarModal = false;
  mostrarModalEliminar = false;
  private snowAEliminar: number | null = null;

  constructor(private snowService: SnowService) {}

  ngOnInit() {
    this.loadSnow();
  }

  private createEmptySnow(): Snow {
    return {
            idSnow: null,   // AUTO PK
      nombre: '',
      fecha: null,
      hora: null,
    };
  }

  abrirModal(item?: Snow) {
    this.selectedSnow = item ? { ...item } : this.createEmptySnow();
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  saveSnow(item: Snow) {
    const request$ = item.idSnow
      ? this.snowService.updateSnow(item)
      : this.snowService.createSnow(item);

    request$.subscribe(() => {
      this.loadSnow();
      this.cerrarModal();
    });
  }

  confirmDelete(snowId: number | null | undefined) {
        if (snowId == null) return;
    this.snowAEliminar = snowId;
    this.mostrarModalEliminar = true;
  }

  deleteSnowConfirmed() {
    if (this.snowAEliminar !== null) {
      this.snowService.deleteSnow(this.snowAEliminar).subscribe(() => {
        this.loadSnow();
        this.cancelarEliminar();
      });
    }
  }

  cancelarEliminar() {
    this.mostrarModalEliminar = false;
    this.snowAEliminar = null;
  }

  private loadSnow() {
    this.snowService.getSnow().subscribe((items: Snow[]) => {
      this.snow = items || [];
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredSnow = this.searchTerm
    ? this.snow.filter(item =>
        item?.nombre && String(item.nombre).toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item?.fecha && String(item.fecha).toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item?.hora && String(item.hora).toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    : [...this.snow];

this.currentPage = 1;
this.updatePagination();
  }

  updatePagination() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;

    this.paginatedSnow = this.filteredSnow.slice(startIndex, endIndex);
}

nextPage() {
    if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.updatePagination();
    }
}

previousPage() {
    if (this.currentPage > 1) {
        this.currentPage--;
        this.updatePagination();
    }
}

get totalPages(): number {
    return Math.ceil(this.filteredSnow.length / this.itemsPerPage);
}

}
