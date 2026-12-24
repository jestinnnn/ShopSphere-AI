import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Products } from '../sevices/products';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { ProductForm } from '../data-type';

@Component({
  selector: 'app-seller-add-product',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './seller-add-product.html',
  styleUrl: './seller-add-product.css',
})
export class SellerAddProduct {
  selectedFile!: File;
  imagePreview: string | ArrayBuffer | null = null;
  isLoading = false;

  constructor(
    public service: Products,
    public route: Router,
  ) {}

  // ✅ File select + preview
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  // ✅ Add product
  addProduct(data: ProductForm) {
    if (this.isLoading) return;

    if (!this.selectedFile) {
      Swal.fire({
        title: 'Error',
        text: 'Please select an image',
        icon: 'error',
      });
      return;
    }

    this.isLoading = true;

    const formData = new FormData();

    formData.append('name', data.name);
    formData.append('price', data.price.toString());
    formData.append('category', data.category);
    formData.append('description', data.description);
    formData.append('color', data.color);
    formData.append('image', this.selectedFile);

    this.service.addProduct(formData).subscribe({
      next: (res) => {
        this.isLoading = false;

        Swal.fire({
          title: 'Success',
          text: 'Product Added Successfully',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });

        this.route.navigate(['/seller-home']);
      },

      error: (err) => {
        this.isLoading = false;

        console.error(err);

        Swal.fire({
          title: 'Error',
          text: 'Failed to add product',
          icon: 'error',
        });
      },
    });
  }
}
