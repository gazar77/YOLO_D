import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload',
  standalone: false,
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})
export class UploadComponent {
  selectedFile: File | null = null;
  previewImage: string | null = null;
  loading = false;

  constructor(private router: Router) {}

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
    .then(res => {
      if (!res.ok) throw new Error('Server Error');
      return res.json();
    })
    .then(data => {
      // حفظ النتيجة في المخزن المحلي لتقرأها صفحة النتائج
      localStorage.setItem('analysisResult', JSON.stringify(data));
      this.loading = false;
      // الانتقال لصفحة النتائج
      this.router.navigate(['/results']);
    })
    .catch(err => {
      console.error('Error:', err);
      this.loading = false;
      alert('حدث خطأ أثناء التحليل');
    });
  }
}
