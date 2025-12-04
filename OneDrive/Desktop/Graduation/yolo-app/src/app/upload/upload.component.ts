import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload',
  standalone: false,
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})
export class UploadComponent {
  constructor(private router: Router) {}

   selectedFile: File | null = null;
  previewImage: string | null = null;
  loading = false;
  result: any = null;
  resultImage: string | null = null;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewImage = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  sendImage() {
    if (!this.selectedFile) {
      alert('اختار صورة الأول');
      return;
    }

    this.loading = true;

    const formData = new FormData();
    formData.append('image', this.selectedFile);

    fetch('http://127.0.0.1:8000/predict', {
      method: 'POST',
      body: formData
    })
      .then(() => {
        this.loading = false;
        this.router.navigate(['/results']); // ➡ ينقلك لصفحة النتائج
      })
      .then(() => fetch('http://127.0.0.1:8000/results/full'))

      .then(res => res.json())
      .then(data => {
        this.result = data;
        if (data.annotated_image_base64) {
          this.resultImage = 'data:image/jpeg;base64,' + data.annotated_image_base64;
        } else if (data.annotated_image_url) {
          this.resultImage = 'http://127.0.0.1:8000' + data.annotated_image_url;
        }
        this.loading = false;
      })
      .catch(err => {
        console.error(err);
        this.loading = false;
        alert('حصل خطأ');
      });
  }
}
