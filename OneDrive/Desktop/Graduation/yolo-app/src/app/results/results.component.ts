import { Component } from '@angular/core';

@Component({
  selector: 'app-results',
  standalone: false,
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent {

 result: any = null;
  resultImage: string | null = null;
  loading = true;

  ngOnInit(): void {
    fetch('http://127.0.0.1:8000/results/full')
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
      });
  }
}
